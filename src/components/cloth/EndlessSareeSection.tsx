import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import type { ClothItem } from "../../data/house";
import { endlessPanels, endlessSareeCopy } from "../../data/sections/endlessSaree";
import ClothButton from "./ClothButton";
import ShineHeading from "./ShineHeading";

interface EndlessSareeSectionProps {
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

export default function EndlessSareeSection({
  id,
  isDraped,
  wishlistIds,
  bagIds,
  onToggleWishlist,
  onAddToBag,
}: EndlessSareeSectionProps) {
  const total = endlessPanels.length;
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const panelElsRef = useRef<(HTMLElement | null)[]>([]);
  const phaseRef = useRef(0);
  const targetPhaseRef = useRef<number | null>(null);
  const dragRef = useRef<{ startX: number; startPhase: number } | null>(null);

  const applyRibbonTransforms = (currentPhase: number) => {
    const nextActive = ((Math.round(currentPhase) % total) + total) % total;
    setActiveIdx((prev) => (prev === nextActive ? prev : nextActive));

    for (let idx = 0; idx < total; idx++) {
      const el = panelElsRef.current[idx];
      if (!el) continue;
      const dist = wrapSigned(idx - currentPhase, total);
      const absDist = Math.abs(dist);
      const visible = absDist <= 2.6;
      const xPct = dist * 78;
      const yPct = Math.sin(dist * 0.95) * -12 - absDist * 4;
      const scale = Math.max(0.56, 1 - absDist * 0.16);
      const rotateY = Math.max(-34, Math.min(34, dist * -14));
      const rotateZ = Math.max(-10, Math.min(10, dist * -4.2));
      const isCenter = absDist < 0.45;
      const brightness = isCenter ? 1.08 : Math.max(0.45, 0.92 - absDist * 0.2);

      el.style.zIndex = String(Math.round(30 - absDist * 5));
      el.style.opacity = visible ? String(Math.max(0.15, 1 - absDist * 0.26)) : "0";
      el.style.pointerEvents = visible ? "auto" : "none";
      el.style.filter = `brightness(${brightness.toFixed(3)})`;
      el.style.transform = `translate3d(calc(-50% + ${xPct.toFixed(2)}%), calc(-50% + ${yPct.toFixed(2)}%), 0) perspective(1100px) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.classList.toggle("is-center", isCenter);
    }
  };

  useEffect(() => {
    applyRibbonTransforms(phaseRef.current);
  }, []);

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
    if (!isInView) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!dragRef.current) {
        if (targetPhaseRef.current !== null) {
          const diff = targetPhaseRef.current - phaseRef.current;
          phaseRef.current += diff * Math.min(1, dt * 7);
          if (Math.abs(diff) < 0.004) {
            phaseRef.current = targetPhaseRef.current;
            targetPhaseRef.current = null;
          }
        } else {
          phaseRef.current += dt * 0.16;
        }
        applyRibbonTransforms(phaseRef.current);
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [isInView]);

  const stepBy = (delta: number) => {
    const base = targetPhaseRef.current ?? Math.round(phaseRef.current);
    const next = base + delta;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      phaseRef.current = next;
      applyRibbonTransforms(next);
    } else {
      targetPhaseRef.current = next;
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    targetPhaseRef.current = null;
    dragRef.current = { startX: e.clientX, startPhase: phaseRef.current };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const next = dragRef.current.startPhase - dx / 260;
    phaseRef.current = next;
    applyRibbonTransforms(next);
  };

  const handlePointerUp = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setIsDragging(false);
    targetPhaseRef.current = Math.round(phaseRef.current);
  };

  const activePanel = endlessPanels[activeIdx] ?? endlessPanels[0];
  const isWishlisted = wishlistIds.includes(activePanel.id);
  const isInBag = bagIds.includes(activePanel.id);
  const formattedPrice = `${endlessSareeCopy.currencySymbol}${activePanel.price.toLocaleString("en-IN")}`;

  return (
    <section
      ref={sectionRef}
      id={id}
      data-cloth-section
      aria-label={`${endlessSareeCopy.headingLead} ${endlessSareeCopy.headingShine}`}
      className={`cloth-section cloth-section--dark endless-section ${
        isDraped ? "is-draped" : ""
      }`}
    >
      <div className="endless-shell">
        <header className="endless-header">
          <p className="endless-eyebrow">{endlessSareeCopy.eyebrow}</p>
          <ShineHeading
            lead={endlessSareeCopy.headingLead}
            shine={endlessSareeCopy.headingShine}
            as="h2"
          />
        </header>

        <div
          className={`endless-ribbon-stage ${isDraped ? "has-streamed" : ""} ${
            isDragging ? "is-dragging" : ""
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <div className="endless-ribbon-track">
            {endlessPanels.map((panel, idx) => (
              <article
                key={panel.id}
                ref={(el) => {
                  panelElsRef.current[idx] = el;
                }}
                className="endless-panel"
                onClick={() => {
                  const dist = wrapSigned(idx - phaseRef.current, total);
                  if (Math.abs(dist) > 0.25) {
                    targetPhaseRef.current = phaseRef.current + dist;
                  }
                }}
              >
                <div className="endless-zari-border endless-zari-border--top" aria-hidden="true" />
                <div className="endless-cloth-body">
                  <span className="endless-motif" aria-hidden="true">❖</span>
                  <div className="endless-photo-frame">
                    <img
                      src={panel.picture}
                      alt={panel.name}
                      loading="lazy"
                      draggable={false}
                      className="endless-photo"
                    />
                  </div>
                  <span className="endless-motif" aria-hidden="true">❖</span>
                </div>
                <div className="endless-zari-border endless-zari-border--bottom" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>

        <div className="endless-footer-bar">
          <div className="endless-controls">
            <button
              type="button"
              className="endless-arrow-btn"
              aria-label={endlessSareeCopy.prevLabel}
              onClick={() => stepBy(-1)}
            >
              <ChevronLeft size={16} />
            </button>
            <span className="endless-counter">
              <strong>{activeIdx + 1}</strong> {endlessSareeCopy.ofTotalSeparator} {total}
            </span>
            <button
              type="button"
              className="endless-arrow-btn"
              aria-label={endlessSareeCopy.nextLabel}
              onClick={() => stepBy(1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="endless-active-meta">
            <span className="endless-panel-kind">{activePanel.kind}</span>
            <h3 className="endless-panel-name">{activePanel.name}</h3>
            <p className="endless-panel-note">{activePanel.note}</p>
            <p className="endless-panel-price">{formattedPrice}</p>

            <div className="endless-panel-actions">
              <ClothButton
                label={isInBag ? endlessSareeCopy.addedToBagLabel : endlessSareeCopy.addToBagLabel}
                icon="plus"
                onClick={() => onAddToBag(activePanel)}
              />
              <button
                type="button"
                aria-label={endlessSareeCopy.wishlistLabel}
                aria-pressed={isWishlisted}
                className={`hanging-wish-btn ${isWishlisted ? "is-active" : ""}`}
                onClick={() => onToggleWishlist(activePanel)}
              >
                <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
