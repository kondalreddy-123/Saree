import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { ClothItem } from "../../data/house";
import { filmsCopy, reelFilms } from "../../data/sections/films";
import ClothButton from "./ClothButton";
import ShineHeading from "./ShineHeading";

interface FilmsSectionProps {
  id: string;
  isDraped: boolean;
  wishlistIds: string[];
  bagIds: string[];
  onToggleWishlist: (item: ClothItem) => void;
  onAddToBag: (item: ClothItem) => void;
}

function wrapSigned(value: number, total: number): number {
  let v = ((value % total) + total) % total;
  if (v > total / 2) v -= total;
  return v;
}

export default function FilmsSection({
  id,
  isDraped,
  wishlistIds,
  bagIds,
  onToggleWishlist,
  onAddToBag,
}: FilmsSectionProps) {
  const total = reelFilms.length;
  const [stripPos, setStripPos] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [storyIndex, setStoryIndex] = useState<number | null>(null);
  const [storyProgress, setStoryProgress] = useState(0);
  const [storyHeld, setStoryHeld] = useState(false);
  const [storyMuted, setStoryMuted] = useState(false);
  const [pullOffsetY, setPullOffsetY] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const stripPosRef = useRef(1);
  const targetPosRef = useRef<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const storyVideoRef = useRef<HTMLVideoElement | null>(null);
  const pullStartYRef = useRef<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setIsInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || isPaused || storyIndex !== null) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const isPhone = window.innerWidth < 768;
    if (isPhone) {
      const timer = window.setInterval(() => {
        const next = Math.round(stripPosRef.current) + 1;
        stripPosRef.current = next;
        setStripPos(next);
      }, 3400);
      return () => window.clearInterval(timer);
    }

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (targetPosRef.current !== null) {
        const diff = targetPosRef.current - stripPosRef.current;
        stripPosRef.current += diff * Math.min(1, dt * 8);
        if (Math.abs(diff) < 0.004) {
          stripPosRef.current = targetPosRef.current;
          targetPosRef.current = null;
        }
      } else {
        stripPosRef.current += dt * 0.14;
      }
      setStripPos(stripPosRef.current);
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [isInView, isPaused, storyIndex]);

  const centerIdx = ((Math.round(stripPos) % total) + total) % total;

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      const dist = Math.abs(wrapSigned(idx - stripPos, total));
      const shouldPlay =
        isInView && !isPaused && storyIndex === null && !reduced && dist <= 1.25;
      if (shouldPlay) {
        if (vid.paused) vid.play().catch(() => {});
      } else if (!vid.paused) {
        vid.pause();
      }
    });
  }, [stripPos, isInView, isPaused, storyIndex, total]);

  useEffect(() => {
    if (storyIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStoryIndex(null);
      else if (e.key === "ArrowLeft") {
        setStoryProgress(0);
        setStoryIndex((prev) => (prev === null ? null : (((prev - 1) % total) + total) % total));
      } else if (e.key === "ArrowRight") {
        setStoryProgress(0);
        setStoryIndex((prev) => (prev === null ? null : (prev + 1) % total));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [storyIndex, total]);

  useEffect(() => {
    if (storyIndex === null) return;
    const vid = storyVideoRef.current;
    if (vid) {
      if (storyHeld) vid.pause();
      else vid.play().catch(() => {});
    }
  }, [storyHeld, storyIndex]);

  useEffect(() => {
    if (storyIndex === null || storyHeld) return;
    const durationMs = 7000;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      setStoryProgress((prev) => {
        const next = prev + dt / durationMs;
        if (next >= 1) {
          setStoryIndex((idx) => (idx === null ? null : (idx + 1) % total));
          return 0;
        }
        return next;
      });
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [storyIndex, storyHeld, total]);

  const stepStrip = (delta: number) => {
    const base = targetPosRef.current ?? Math.round(stripPosRef.current);
    const next = base + delta;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      stripPosRef.current = next;
      setStripPos(next);
    } else {
      targetPosRef.current = next;
    }
  };

  const openStory = (idx: number) => {
    setStoryProgress(0);
    setStoryMuted(false);
    setStoryHeld(false);
    setPullOffsetY(0);
    setStoryIndex(idx);
  };

  const activeStory = storyIndex !== null ? reelFilms[storyIndex] : null;
  const formatPrice = (amount: number) =>
    `${filmsCopy.currencySymbol}${amount.toLocaleString("en-IN")}`;

  return (
    <section
      ref={sectionRef}
      id={id}
      data-cloth-section
      aria-label={`${filmsCopy.headingLead} ${filmsCopy.headingShine}`}
      className={`cloth-section cloth-section--white films-section ${
        isDraped ? "is-draped" : ""
      }`}
    >
      <div className="films-shell">
        <header className="films-header">
          <div>
            <p className="films-eyebrow">{filmsCopy.eyebrow}</p>
            <ShineHeading
              lead={filmsCopy.headingLead}
              shine={filmsCopy.headingShine}
              as="h2"
            />
          </div>

          <div className="films-header-right">
            <p className="films-caption">{filmsCopy.caption}</p>
            <div className="films-controls">
              <button
                type="button"
                className="films-ctrl-btn"
                aria-label={filmsCopy.prevLabel}
                onClick={() => stepStrip(-1)}
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                className="films-ctrl-btn films-ctrl-btn--dark"
                aria-label={isPaused ? filmsCopy.playStripLabel : filmsCopy.pauseStripLabel}
                onClick={() => setIsPaused((p) => !p)}
              >
                {isPaused ? <Play size={14} /> : <Pause size={14} />}
              </button>
              <button
                type="button"
                className="films-ctrl-btn"
                aria-label={filmsCopy.nextLabel}
                onClick={() => stepStrip(1)}
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </header>

        <div className="films-strip-stage">
          {reelFilms.map((reel, idx) => {
            const dist = wrapSigned(idx - stripPos, total);
            const absDist = Math.abs(dist);
            const isCenter = idx === centerIdx && absDist < 0.55;
            const visible = absDist <= 3.35;
            const xPct = dist * 96;
            const scale = Math.max(0.68, 1.04 - absDist * 0.11);
            const rotateY = Math.max(-18, Math.min(18, dist * -4.8));

            return (
              <article
                key={reel.id}
                className={`films-card ${isCenter ? "is-center" : ""}`}
                style={{
                  zIndex: Math.round(30 - absDist * 4),
                  opacity: visible ? Math.max(0.35, 1 - absDist * 0.18) : 0,
                  pointerEvents: visible ? "auto" : "none",
                  transform: `translate3d(calc(-50% + ${xPct}%), -50%, 0) perspective(1100px) rotateY(${rotateY}deg) scale(${scale})`,
                }}
              >
                <button
                  type="button"
                  aria-label={
                    isCenter ? `${filmsCopy.openReelLabel}: ${reel.name}` : reel.name
                  }
                  className="films-card-btn"
                  onClick={() => {
                    if (isCenter) openStory(idx);
                    else targetPosRef.current = stripPosRef.current + dist;
                  }}
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={reel.videoSrc}
                    poster={reel.picture}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="films-card-video"
                  />
                  <div className="films-card-scrim" aria-hidden="true" />
                  <div className="films-card-top">
                    <span className="films-reel-tag">• {reel.reelTag}</span>
                    <span className="films-reel-dur">{reel.duration}</span>
                  </div>
                  {isCenter && (
                    <span className="films-center-play" aria-hidden="true">
                      <Play size={20} fill="currentColor" />
                    </span>
                  )}
                  <div className="films-card-bottom">
                    <span className="films-reel-kind">{reel.kind}</span>
                    <strong className="films-reel-name">{reel.name}</strong>
                    <span className="films-reel-loc">{reel.location}</span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {activeStory && storyIndex !== null && (
        <div
          className="films-story-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={activeStory.name}
          style={{
            transform: pullOffsetY > 0 ? `translateY(${pullOffsetY}px)` : undefined,
          }}
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest("button")) return;
            pullStartYRef.current = e.clientY;
            setStoryHeld(true);
          }}
          onPointerMove={(e) => {
            if (pullStartYRef.current === null) return;
            setPullOffsetY(Math.max(0, e.clientY - pullStartYRef.current));
          }}
          onPointerUp={(e) => {
            const dy = pullStartYRef.current !== null ? e.clientY - pullStartYRef.current : 0;
            pullStartYRef.current = null;
            setStoryHeld(false);
            if (dy > 90) setStoryIndex(null);
            else setPullOffsetY(0);
          }}
          onPointerCancel={() => {
            pullStartYRef.current = null;
            setStoryHeld(false);
            setPullOffsetY(0);
          }}
        >
          <div className="films-story-frame">
            <div className="films-story-bars" aria-hidden="true">
              {reelFilms.map((r, i) => {
                const fill = i < storyIndex ? 100 : i === storyIndex ? storyProgress * 100 : 0;
                return (
                  <span key={r.id} className="films-story-bar">
                    <span className="films-story-bar-fill" style={{ width: `${fill}%` }} />
                  </span>
                );
              })}
            </div>

            <div className="films-story-top">
              <div className="films-story-id">
                <strong>{activeStory.name}</strong>
                <span>{activeStory.location}</span>
              </div>
              <div className="films-story-top-btns">
                <button
                  type="button"
                  className="films-story-icon"
                  aria-label={storyMuted ? filmsCopy.unmuteLabel : filmsCopy.muteLabel}
                  onClick={() => setStoryMuted((m) => !m)}
                >
                  {storyMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <button
                  type="button"
                  className="films-story-icon"
                  aria-label={filmsCopy.closeStoryLabel}
                  onClick={() => setStoryIndex(null)}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <video
              key={activeStory.id}
              ref={storyVideoRef}
              src={activeStory.videoSrc}
              poster={activeStory.picture}
              autoPlay
              loop
              playsInline
              muted={storyMuted}
              className="films-story-video"
            />

            <button
              type="button"
              aria-label={filmsCopy.prevLabel}
              className="films-story-tap films-story-tap--left"
              onClick={() => {
                setStoryProgress(0);
                setStoryIndex((((storyIndex - 1) % total) + total) % total);
              }}
            />
            <button
              type="button"
              aria-label={filmsCopy.nextLabel}
              className="films-story-tap films-story-tap--right"
              onClick={() => {
                setStoryProgress(0);
                setStoryIndex((storyIndex + 1) % total);
              }}
            />

            <div className="films-story-bottom">
              <div>
                <p className="films-story-kind">{activeStory.kind}</p>
                <p className="films-story-price">{formatPrice(activeStory.price)}</p>
              </div>

              <div className="films-story-actions">
                <button
                  type="button"
                  aria-label={filmsCopy.wishlistLabel}
                  aria-pressed={wishlistIds.includes(activeStory.id)}
                  className={`hanging-wish-btn ${
                    wishlistIds.includes(activeStory.id) ? "is-active" : ""
                  }`}
                  onClick={() => onToggleWishlist(activeStory)}
                >
                  <Heart
                    size={16}
                    fill={wishlistIds.includes(activeStory.id) ? "currentColor" : "none"}
                  />
                </button>
                <ClothButton
                  label={
                    bagIds.includes(activeStory.id)
                      ? filmsCopy.addedToBagLabel
                      : filmsCopy.addToBagLabel
                  }
                  icon="plus"
                  onClick={() => onAddToBag(activeStory)}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
