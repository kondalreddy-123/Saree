import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import {
  hangingSilkCopy,
  hangingSilks,
  type HangingSilkItem,
} from "../../data/sections/hangingSilk";
import { sceneDirector } from "../../lib/clothScene/sceneDirector";
import {
  createSilkProgram,
  disposeSilkProgram,
  drawSilkFrame,
  HOUSE_LAMP,
  type SilkPalette,
  type SilkProgramState,
} from "../../lib/clothScene/silkRecipe";
import ClothButton from "./ClothButton";

interface HangingSilkHeroProps {
  id: string;
  isDraped: boolean;
  wishlistIds: string[];
  bagIds: string[];
  onToggleWishlist: (item: HangingSilkItem) => void;
  onAddToBag: (item: HangingSilkItem) => void;
}

export default function HangingSilkHero({
  id,
  isDraped,
  wishlistIds,
  bagIds,
  onToggleWishlist,
  onAddToBag,
}: HangingSilkHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [wipeDir, setWipeDir] = useState<1 | -1>(1);
  const [isWiping, setIsWiping] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const programRef = useRef<SilkProgramState | null>(null);
  const swipeStartX = useRef<number | null>(null);
  const wipeRafRef = useRef<number | null>(null);
  const wipeStateRef = useRef<{
    activeIndex: number;
    prevIndex: number;
    wipePos: number;
    wipeDir: 1 | -1;
  }>({ activeIndex: 0, prevIndex: 0, wipePos: -1, wipeDir: 1 });

  const activeSilk = hangingSilks[activeIndex] ?? hangingSilks[0];
  const prevSilk = hangingSilks[prevIndex] ?? activeSilk;

  const triggerSilkChange = useCallback(
    (nextIdx: number, dir: 1 | -1, byUser: boolean) => {
      if (byUser) setHasInteracted(true);
      const bounded = ((nextIdx % hangingSilks.length) + hangingSilks.length) % hangingSilks.length;
      if (bounded === wipeStateRef.current.activeIndex) return;

      const oldIdx = wipeStateRef.current.activeIndex;
      setPrevIndex(oldIdx);
      setActiveIndex(bounded);
      setWipeDir(dir);

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (wipeRafRef.current !== null) {
        window.cancelAnimationFrame(wipeRafRef.current);
        wipeRafRef.current = null;
      }

      if (reduced) {
        wipeStateRef.current = { activeIndex: bounded, prevIndex: bounded, wipePos: -1, wipeDir: dir };
        setIsWiping(false);
        return;
      }

      setIsWiping(true);
      const start = performance.now();
      const duration = 760;

      const tickWipe = (now: number) => {
        const raw = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - raw, 3);
        const pos = dir === 1 ? eased : 1 - eased;

        wipeStateRef.current = { activeIndex: bounded, prevIndex: oldIdx, wipePos: pos, wipeDir: dir };
        if (stageRef.current) {
          stageRef.current.style.setProperty("--wipe-pct", `${(pos * 100).toFixed(2)}%`);
        }

        if (raw < 1) {
          wipeRafRef.current = window.requestAnimationFrame(tickWipe);
        } else {
          wipeStateRef.current = { activeIndex: bounded, prevIndex: bounded, wipePos: -1, wipeDir: dir };
          setIsWiping(false);
          wipeRafRef.current = null;
        }
      };

      wipeRafRef.current = window.requestAnimationFrame(tickWipe);
    },
    []
  );

  useEffect(() => {
    if (hasInteracted) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      if (step >= hangingSilks.length) {
        window.clearInterval(timer);
        return;
      }
      triggerSilkChange(step, 1, false);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [hasInteracted, triggerSilkChange]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    let activeGl: WebGLRenderingContext | null = null;

    const unregister = sceneDirector.register({
      id,
      element: host,
      canvas,
      contextType: "webgl",
      prepare: () => {
        hangingSilks.forEach((s) => {
          const img = new Image();
          img.src = s.picture;
        });
      },
      draw: (frame) => {
        if (!frame.gl) throw new Error("WebGL context unavailable");
        activeGl = frame.gl;
        if (!programRef.current) programRef.current = createSilkProgram(frame.gl);
        const st = wipeStateRef.current;
        const curr = hangingSilks[st.activeIndex] ?? hangingSilks[0];
        const prev = hangingSilks[st.prevIndex] ?? curr;
        const palette: SilkPalette = {
          warp: curr.warp,
          weft: curr.weft,
          prevWarp: prev.warp,
          prevWeft: prev.weft,
          gold: [0.86, 0.7, 0.38],
          opacity: 1.0,
          lightMode: 0,
          wipePos: st.wipePos,
          wipeDir: st.wipeDir,
        };
        void HOUSE_LAMP;
        drawSilkFrame(frame.gl, programRef.current, frame, palette);
      },
      onError: () => setSceneFailed(true),
    });

    return () => {
      unregister();
      if (wipeRafRef.current !== null) window.cancelAnimationFrame(wipeRafRef.current);
      if (activeGl && programRef.current) {
        disposeSilkProgram(activeGl, programRef.current);
        programRef.current = null;
      }
    };
  }, [id]);

  const handlePointerDown = (e: React.PointerEvent) => {
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (swipeStartX.current === null) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) triggerSilkChange(activeIndex + 1, 1, true);
    else triggerSilkChange(activeIndex - 1, -1, true);
  };

  const isWishlisted = wishlistIds.includes(activeSilk.id);
  const isInBag = bagIds.includes(activeSilk.id);
  const formattedPrice = `${hangingSilkCopy.currencySymbol}${activeSilk.price.toLocaleString("en-IN")}`;

  return (
    <section
      id={id}
      data-cloth-section
      aria-label={`${hangingSilkCopy.headlineLeftTop} ${hangingSilkCopy.headlineLeftBottom} ${hangingSilkCopy.headlineRightTop} ${hangingSilkCopy.headlineRightBottom}`}
      className={`cloth-section cloth-section--plum hanging-hero ${isDraped ? "is-draped" : ""}`}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <div ref={hostRef} data-scene-id={id} className="cloth-scene-layer" aria-hidden="true">
        {sceneFailed ? (
          <img src={activeSilk.picture} alt={activeSilk.name} className="cloth-scene-fallback is-primary" />
        ) : (
          <canvas ref={canvasRef} className="cloth-scene-canvas" />
        )}
      </div>

      <div
        ref={stageRef}
        className={`hanging-hero-stage ${isWiping ? "is-wiping" : ""} ${
          wipeDir === -1 ? "is-wipe-rtl" : "is-wipe-ltr"
        }`}
      >
        <h1 className="hanging-gold-headline">
          <span className="hanging-headline-left">
            <span>{hangingSilkCopy.headlineLeftTop}</span>
            <span>{hangingSilkCopy.headlineLeftBottom}</span>
          </span>
          <span className="hanging-headline-right">
            <span>{hangingSilkCopy.headlineRightTop}</span>
            <span>{hangingSilkCopy.headlineRightBottom}</span>
          </span>
        </h1>

        <div className="hanging-model-frame">
          {isWiping && (
            <img src={prevSilk.picture} alt={prevSilk.name} className="hanging-model-img hanging-model-img--prev" />
          )}
          <img src={activeSilk.picture} alt={activeSilk.name} className="hanging-model-img hanging-model-img--curr" />
        </div>

        <div className="hanging-bottom-left">
          <p className="hanging-desc">{hangingSilkCopy.subtitle}</p>
          <div className="hanging-cta-row">
            <ClothButton
              label={hangingSilkCopy.tryLookLabel}
              href={hangingSilkCopy.tryLookHref}
              icon="arrow"
              onClick={() => setHasInteracted(true)}
            />
            <ClothButton
              label={hangingSilkCopy.browseRackLabel}
              href={hangingSilkCopy.browseRackHref}
              icon="arrow"
              variant="light"
              onClick={() => setHasInteracted(true)}
            />
          </div>
        </div>

        <div className="hanging-bottom-right">
          <div className="hanging-swatch-bar">
            <button
              type="button"
              className="hanging-arrow-btn"
              aria-label={hangingSilkCopy.prevSilkLabel}
              onClick={() => triggerSilkChange(activeIndex - 1, -1, true)}
            >
              <ChevronLeft size={16} />
            </button>

            <div className="hanging-swatches" role="group" aria-label={hangingSilkCopy.nextSilkLabel}>
              {hangingSilks.map((silk, idx) => (
                <button
                  key={silk.id}
                  type="button"
                  aria-label={silk.name}
                  aria-pressed={idx === activeIndex}
                  className={`hanging-swatch ${idx === activeIndex ? "is-selected" : ""}`}
                  style={{ background: silk.swatchGradient }}
                  onClick={() => triggerSilkChange(idx, idx >= activeIndex ? 1 : -1, true)}
                />
              ))}
            </div>

            <button
              type="button"
              className="hanging-arrow-btn"
              aria-label={hangingSilkCopy.nextSilkLabel}
              onClick={() => triggerSilkChange(activeIndex + 1, 1, true)}
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="hanging-silk-meta">
            <h2 className="hanging-silk-name">{activeSilk.name}</h2>
            <p className="hanging-silk-sub">
              <span>{activeSilk.colour}</span>
              <span className="hanging-silk-price">{formattedPrice}</span>
            </p>
          </div>

          <div className="hanging-bag-row">
            <button
              type="button"
              aria-label={hangingSilkCopy.wishlistLabel}
              aria-pressed={isWishlisted}
              className={`hanging-wish-btn ${isWishlisted ? "is-active" : ""}`}
              onClick={() => {
                setHasInteracted(true);
                onToggleWishlist(activeSilk);
              }}
            >
              <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
            </button>

            <ClothButton
              label={isInBag ? hangingSilkCopy.addedToBagLabel : hangingSilkCopy.addToBagLabel}
              icon="plus"
              variant="light"
              onClick={() => {
                setHasInteracted(true);
                onAddToBag(activeSilk);
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
