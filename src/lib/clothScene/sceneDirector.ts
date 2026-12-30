export type QualityTier = 2 | 1 | 0;

export interface SharedPointerState {
  x: number;
  y: number;
  smoothX: number;
  smoothY: number;
  active: boolean;
}

export interface SharedScrollState {
  y: number;
  velocity: number;
  isScrolling: boolean;
}

export interface SceneFrame {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;
  gl: WebGLRenderingContext | null;
  width: number;
  height: number;
  dpr: number;
  time: number;
  dt: number;
  pointer: SharedPointerState;
  scroll: SharedScrollState;
  sectionProgress: number;
  qualityTier: QualityTier;
  reducedMotion: boolean;
}

export interface ClothSceneAdapter {
  id: string;
  element: HTMLElement;
  canvas: HTMLCanvasElement;
  contextType?: "2d" | "webgl";
  prepare?: () => void | Promise<void>;
  draw: (frame: SceneFrame) => void;
  onError?: () => void;
}

interface RegisteredScene {
  adapter: ClothSceneAdapter;
  ctx: CanvasRenderingContext2D | null;
  gl: WebGLRenderingContext | null;
  visible: boolean;
  prepared: boolean;
  preparing: boolean;
  failed: boolean;
  width: number;
  height: number;
  dpr: number;
  sectionProgress: number;
}

const MAX_PIXEL_BUDGET = 1_150_000;
const QUALITY_SCALES: Record<QualityTier, number> = { 2: 1, 1: 0.78, 0: 0.58 };
const MAX_DPR_BY_TIER: Record<QualityTier, number> = { 2: 1.75, 1: 1.25, 0: 1 };

class SceneDirector {
  private scenes = new Map<string, RegisteredScene>();
  private observer: IntersectionObserver | null = null;
  private rafId: number | null = null;
  private lastTick = 0;
  private elapsed = 0;
  private listenersAttached = false;
  private pointer: SharedPointerState = { x: 0, y: 0, smoothX: 0, smoothY: 0, active: false };
  private scroll: SharedScrollState = { y: 0, velocity: 0, isScrolling: false };
  private scrollIdleTimer: number | null = null;
  private idleWarmHandle: number | null = null;
  private usingIdleCallback = false;
  private qualityTier: QualityTier = 2;
  private missedFrameStreak = 0;
  private reducedMotion = false;
  private motionQuery: MediaQueryList | null = null;

  register(adapter: ClothSceneAdapter): () => void {
    this.ensureEnvironment();
    let ctx: CanvasRenderingContext2D | null = null;
    let gl: WebGLRenderingContext | null = null;
    const mode = adapter.contextType ?? "2d";

    try {
      if (mode === "webgl") {
        gl =
          (adapter.canvas.getContext("webgl2", { alpha: true, antialias: false }) as WebGLRenderingContext | null) ||
          (adapter.canvas.getContext("webgl", { alpha: true, antialias: false }) as WebGLRenderingContext | null);
      } else {
        ctx = adapter.canvas.getContext("2d", { alpha: true, desynchronized: true });
      }
    } catch {
      ctx = null;
      gl = null;
    }

    if (!ctx && !gl) {
      adapter.onError?.();
      return () => {};
    }

    const entry: RegisteredScene = {
      adapter,
      ctx,
      gl,
      visible: false,
      prepared: !adapter.prepare,
      preparing: false,
      failed: false,
      width: 0,
      height: 0,
      dpr: 1,
      sectionProgress: 0.5,
    };

    this.scenes.set(adapter.id, entry);
    this.sizeCanvas(entry);
    this.observer?.observe(adapter.element);
    this.scheduleIdleWarmup();

    return () => {
      this.observer?.unobserve(adapter.element);
      this.scenes.delete(adapter.id);
      if (this.scenes.size === 0) this.teardownEnvironment();
    };
  }

  private ensureEnvironment() {
    if (typeof window === "undefined") return;
    if (!this.observer) {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const ioEntry of entries) {
            const id = ioEntry.target.getAttribute("data-scene-id");
            if (!id) continue;
            const scene = this.scenes.get(id);
            if (!scene || scene.failed) continue;
            scene.visible = ioEntry.isIntersecting;
            if (scene.visible && !scene.prepared && !scene.preparing) this.prepareScene(scene);
          }
          this.syncLoop();
        },
        { threshold: 0.01 }
      );
    }

    if (!this.listenersAttached) {
      this.listenersAttached = true;
      this.scroll.y = window.scrollY || 0;
      this.motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      this.reducedMotion = this.motionQuery.matches;
      this.motionQuery.addEventListener("change", this.handleMotionChange);
      window.addEventListener("pointermove", this.handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", this.handlePointerLeave, { passive: true });
      window.addEventListener("scroll", this.handleScroll, { passive: true });
      window.addEventListener("resize", this.handleResize, { passive: true });
      document.addEventListener("visibilitychange", this.handleVisibility);
    }
  }

  private teardownEnvironment() {
    this.stopLoop();
    this.cancelIdleWarmup();
    if (this.scrollIdleTimer !== null) {
      window.clearTimeout(this.scrollIdleTimer);
      this.scrollIdleTimer = null;
    }
    this.observer?.disconnect();
    this.observer = null;
    if (this.listenersAttached) {
      this.listenersAttached = false;
      this.motionQuery?.removeEventListener("change", this.handleMotionChange);
      window.removeEventListener("pointermove", this.handlePointerMove);
      window.removeEventListener("pointerleave", this.handlePointerLeave);
      window.removeEventListener("scroll", this.handleScroll);
      window.removeEventListener("resize", this.handleResize);
      document.removeEventListener("visibilitychange", this.handleVisibility);
    }
  }

  private handleMotionChange = (e: MediaQueryListEvent) => {
    this.reducedMotion = e.matches;
    this.drawSingleStaticPass();
    this.syncLoop();
  };

  private handlePointerMove = (e: PointerEvent) => {
    this.pointer.x = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
    this.pointer.y = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
    this.pointer.active = true;
  };

  private handlePointerLeave = () => {
    this.pointer.active = false;
  };

  private handleScroll = () => {
    const nextY = window.scrollY || 0;
    this.scroll.velocity = nextY - this.scroll.y;
    this.scroll.y = nextY;
    this.scroll.isScrolling = true;
    this.cancelIdleWarmup();
    if (this.scrollIdleTimer !== null) window.clearTimeout(this.scrollIdleTimer);
    this.scrollIdleTimer = window.setTimeout(() => {
      this.scroll.isScrolling = false;
      this.scroll.velocity = 0;
      this.scheduleIdleWarmup();
    }, 180);
  };

  private handleResize = () => {
    for (const scene of this.scenes.values()) this.sizeCanvas(scene);
    this.drawSingleStaticPass();
  };

  private handleVisibility = () => {
    if (document.hidden) {
      this.stopLoop();
      this.cancelIdleWarmup();
    } else {
      this.lastTick = performance.now();
      this.syncLoop();
      this.scheduleIdleWarmup();
    }
  };

  private sizeCanvas(scene: RegisteredScene) {
    if (scene.failed) return;
    const rect = scene.adapter.element.getBoundingClientRect();
    const cssW = Math.max(1, Math.round(rect.width));
    const cssH = Math.max(1, Math.round(rect.height));
    const tierMaxDpr = MAX_DPR_BY_TIER[this.qualityTier];
    const tierScale = QUALITY_SCALES[this.qualityTier];
    const nativeDpr = Math.min(window.devicePixelRatio || 1, tierMaxDpr);
    const budgetDpr = Math.sqrt(MAX_PIXEL_BUDGET / Math.max(1, cssW * cssH));
    const effectiveDpr = Math.max(0.5, Math.min(nativeDpr, budgetDpr) * tierScale);
    const targetW = Math.max(1, Math.round(cssW * effectiveDpr));
    const targetH = Math.max(1, Math.round(cssH * effectiveDpr));
    if (scene.adapter.canvas.width !== targetW || scene.adapter.canvas.height !== targetH) {
      scene.adapter.canvas.width = targetW;
      scene.adapter.canvas.height = targetH;
    }
    if (scene.gl) scene.gl.viewport(0, 0, targetW, targetH);
    scene.width = cssW;
    scene.height = cssH;
    scene.dpr = effectiveDpr;
  }

  private async prepareScene(scene: RegisteredScene) {
    if (scene.prepared || scene.preparing || scene.failed) return;
    scene.preparing = true;
    try {
      await scene.adapter.prepare?.();
      scene.prepared = true;
    } catch {
      this.failScene(scene);
    } finally {
      scene.preparing = false;
    }
  }

  private failScene(scene: RegisteredScene) {
    scene.failed = true;
    scene.visible = false;
    scene.adapter.onError?.();
    this.syncLoop();
  }

  private scheduleIdleWarmup() {
    if (typeof window === "undefined" || document.hidden || this.scroll.isScrolling) return;
    this.cancelIdleWarmup();
    const runOne = (deadline?: IdleDeadline) => {
      if (document.hidden || this.scroll.isScrolling) return;
      if (deadline && deadline.timeRemaining() < 4 && !deadline.didTimeout) {
        this.scheduleIdleWarmup();
        return;
      }
      const nextScene = Array.from(this.scenes.values()).find(
        (s) => !s.prepared && !s.preparing && !s.failed
      );
      if (!nextScene) return;
      this.prepareScene(nextScene).finally(() => {
        if (!document.hidden && !this.scroll.isScrolling) this.scheduleIdleWarmup();
      });
    };
    const win = window as Window & {
      requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number;
    };
    if (typeof win.requestIdleCallback === "function") {
      this.usingIdleCallback = true;
      this.idleWarmHandle = win.requestIdleCallback(runOne, { timeout: 600 });
    } else {
      this.usingIdleCallback = false;
      this.idleWarmHandle = window.setTimeout(() => runOne(), 120);
    }
  }

  private cancelIdleWarmup() {
    if (this.idleWarmHandle === null) return;
    const win = window as Window & { cancelIdleCallback?: (id: number) => void };
    if (this.usingIdleCallback && typeof win.cancelIdleCallback === "function") {
      win.cancelIdleCallback(this.idleWarmHandle);
    } else {
      window.clearTimeout(this.idleWarmHandle);
    }
    this.idleWarmHandle = null;
  }

  private hasVisibleScene(): boolean {
    for (const scene of this.scenes.values()) {
      if (scene.visible && !scene.failed) return true;
    }
    return false;
  }

  private syncLoop() {
    if (document.hidden || !this.hasVisibleScene()) {
      this.stopLoop();
      return;
    }
    if (this.reducedMotion) {
      this.stopLoop();
      this.drawSingleStaticPass();
      return;
    }
    if (this.rafId === null) {
      this.lastTick = performance.now();
      this.rafId = window.requestAnimationFrame(this.tick);
    }
  }

  private stopLoop() {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private checkFrameBudget(rawDtMs: number) {
    if (rawDtMs > 28) {
      this.missedFrameStreak += 1;
      if (this.missedFrameStreak >= 18 && this.qualityTier > 0) {
        this.qualityTier = (this.qualityTier - 1) as QualityTier;
        this.missedFrameStreak = 0;
        for (const scene of this.scenes.values()) this.sizeCanvas(scene);
      }
    } else {
      this.missedFrameStreak = Math.max(0, this.missedFrameStreak - 1);
    }
  }

  private updateSectionProgress(scene: RegisteredScene) {
    const rect = scene.adapter.element.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const total = vh + rect.height;
    const raw = total > 0 ? (vh - rect.top) / total : 0.5;
    scene.sectionProgress = Math.max(0, Math.min(1, raw));
  }

  private drawSingleStaticPass() {
    for (const scene of this.scenes.values()) {
      if (!scene.visible || scene.failed || (!scene.ctx && !scene.gl)) continue;
      this.drawScene(scene, 0);
    }
  }

  private drawScene(scene: RegisteredScene, dt: number) {
    if ((!scene.ctx && !scene.gl) || scene.failed) return;
    this.updateSectionProgress(scene);
    try {
      if (scene.ctx) scene.ctx.setTransform(scene.dpr, 0, 0, scene.dpr, 0, 0);
      scene.adapter.draw({
        canvas: scene.adapter.canvas,
        ctx: scene.ctx,
        gl: scene.gl,
        width: scene.width,
        height: scene.height,
        dpr: scene.dpr,
        time: this.elapsed,
        dt,
        pointer: this.pointer,
        scroll: this.scroll,
        sectionProgress: scene.sectionProgress,
        qualityTier: this.qualityTier,
        reducedMotion: this.reducedMotion,
      });
    } catch {
      this.failScene(scene);
    }
  }

  private tick = (now: number) => {
    this.rafId = null;
    if (document.hidden || !this.hasVisibleScene() || this.reducedMotion) return;
    const rawDtMs = now - this.lastTick;
    this.lastTick = now;
    this.checkFrameBudget(rawDtMs);
    const dt = Math.min(0.05, Math.max(0.001, rawDtMs / 1000));
    this.elapsed += dt;
    const lerp = Math.min(1, dt * 6);
    const targetX = this.pointer.active ? this.pointer.x : 0;
    const targetY = this.pointer.active ? this.pointer.y : 0;
    this.pointer.smoothX += (targetX - this.pointer.smoothX) * lerp;
    this.pointer.smoothY += (targetY - this.pointer.smoothY) * lerp;
    for (const scene of this.scenes.values()) {
      if (scene.visible && !scene.failed) this.drawScene(scene, dt);
    }
    this.rafId = window.requestAnimationFrame(this.tick);
  };
}

export const sceneDirector = new SceneDirector();
