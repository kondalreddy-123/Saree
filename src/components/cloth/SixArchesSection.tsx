import { useEffect, useRef, useState } from "react";
import { sixArchItems, sixArchesCopy } from "../../data/sections/sixArches";
import ClothButton from "./ClothButton";
import ShineHeading from "./ShineHeading";

interface SixArchesSectionProps {
  id: string;
  isDraped: boolean;
}

export default function SixArchesSection({ id, isDraped }: SixArchesSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(3);
  const [userControlled, setUserControlled] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const rowRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollInitRef = useRef(false);

  const scrollToArch = (idx: number, smooth = true) => {
    const row = rowRef.current;
    const card = cardRefs.current[idx];
    if (!row || !card || window.innerWidth >= 900) return;
    const targetLeft = card.offsetLeft - (row.clientWidth - card.offsetWidth) / 2;
    row.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth ? "smooth" : "auto",
    });
  };

  useEffect(() => {
    if (scrollInitRef.current) return;
    if (typeof window !== "undefined" && window.innerWidth < 900) {
      scrollInitRef.current = true;
      window.requestAnimationFrame(() => scrollToArch(activeIndex, false));
    }
  }, [activeIndex]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setIsInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || userControlled) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sixArchItems.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isInView, userControlled]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    el.style.setProperty("--arch-px", nx.toFixed(3));
    el.style.setProperty("--arch-py", ny.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty("--arch-px", "0");
    el.style.setProperty("--arch-py", "0");
  };

  const handleRowScroll = () => {
    const row = rowRef.current;
    if (!row || window.innerWidth >= 900) return;
    const rowRect = row.getBoundingClientRect();
    const center = rowRect.left + rowRect.width / 2;
    let bestIdx = activeIndex;
    let bestDist = Infinity;
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const r = card.getBoundingClientRect();
      const dist = Math.abs(r.left + r.width / 2 - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    if (bestIdx !== activeIndex) {
      setUserControlled(true);
      setActiveIndex(bestIdx);
    }
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      data-cloth-section
      aria-label={`${sixArchesCopy.headingLead} ${sixArchesCopy.headingShine}`}
      className={`cloth-section cloth-section--white arches-section ${
        isDraped ? "is-draped" : ""
      }`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="arches-shell">
        <header className="arches-header">
          <div className="arches-heading-group">
            <p className="arches-eyebrow">{sixArchesCopy.eyebrow}</p>
            <ShineHeading
              lead={sixArchesCopy.headingLead}
              shine={sixArchesCopy.headingShine}
              as="h2"
            />
          </div>
          <p className="arches-caption">{sixArchesCopy.rightCaption}</p>
        </header>

        <div
          ref={rowRef}
          className="arches-row"
          onScroll={handleRowScroll}
          onMouseLeave={() => setUserControlled(false)}
        >
          {sixArchItems.map((arch, idx) => {
            const isOpen = idx === activeIndex;
            const curtainVars = {
              "--curtain-light": arch.curtainLight,
              "--curtain-mid": arch.curtainMid,
              "--curtain-dark": arch.curtainDark,
            } as React.CSSProperties;

            return (
              <div
                key={arch.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`arch-item ${isOpen ? "is-open" : ""}`}
                style={curtainVars}
                onMouseEnter={() => {
                  setUserControlled(true);
                  setActiveIndex(idx);
                }}
                onClick={() => {
                  setUserControlled(true);
                  setActiveIndex(idx);
                  scrollToArch(idx);
                }}
              >
                <div className="arch-frame">
                  <div className="arch-portal">
                    <div className="arch-scene">
                      <img src={arch.picture} alt="" aria-hidden="true" loading="lazy" className="arch-layer-wall" />
                      <img src={arch.picture} alt={arch.name} loading="lazy" className="arch-layer-woman" />
                      <div className="arch-scene-scrim" aria-hidden="true" />
                    </div>

                    <div className="arch-curtain arch-curtain--left" aria-hidden="true">
                      <div className="arch-curtain-cloth" />
                      <div className="arch-curtain-zari" />
                    </div>
                    <div className="arch-curtain arch-curtain--right" aria-hidden="true">
                      <div className="arch-curtain-cloth" />
                      <div className="arch-curtain-zari" />
                    </div>

                    <div className="arch-open-overlay">
                      <p className="arch-mood-line">{arch.moodLine}</p>
                      <ClothButton
                        label={sixArchesCopy.stepInsideLabel}
                        href={arch.targetHref}
                        icon="arrow"
                        variant="light"
                        className="cloth-pill-btn--compact"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  aria-pressed={isOpen}
                  className="arch-label-btn"
                  onFocus={() => {
                    setUserControlled(true);
                    setActiveIndex(idx);
                  }}
                >
                  {arch.name}
                </button>
              </div>
            );
          })}
        </div>

        <div className="arches-mobile-dots" aria-label="Select mood">
          {sixArchItems.map((arch, idx) => (
            <button
              key={`dot-${arch.id}`}
              type="button"
              aria-label={arch.name}
              aria-pressed={idx === activeIndex}
              className={`arches-mobile-dot ${idx === activeIndex ? "is-active" : ""}`}
              onClick={() => {
                setUserControlled(true);
                setActiveIndex(idx);
                scrollToArch(idx);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
