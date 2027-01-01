import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Heart, RotateCw, X } from "lucide-react";
import type { ClothItem } from "../../data/house";
import {
  clothesRailCopy,
  RAIL_KINDS,
  railGarments,
  type RailGarment,
  type RailKind,
} from "../../data/sections/clothesRail";
import ClothButton from "./ClothButton";
import ShineHeading from "./ShineHeading";

interface ClothesRailSectionProps {
  id: string;
  isDraped: boolean;
  wishlistIds: string[];
  bagIds: string[];
  onToggleWishlist: (item: ClothItem) => void;
  onAddToBag: (item: ClothItem) => void;
}

interface HangerPhysics {
  angle: number;
  angVel: number;
  shiftX: number;
}

export default function ClothesRailSection({
  id,
  isDraped,
  wishlistIds,
  bagIds,
  onToggleWishlist,
  onAddToBag,
}: ClothesRailSectionProps) {
  const [selectedKind, setSelectedKind] = useState<RailKind>("All pieces");
  const [inspected, setInspected] = useState<RailGarment | null>(null);
  const [inspectSide, setInspectSide] = useState<"front" | "back">("front");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [isInView, setIsInView] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const railTrackRef = useRef<HTMLDivElement | null>(null);
  const hangerElsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const physicsRef = useRef<HangerPhysics[]>([]);
  const pointerNormXRef = useRef<number | null>(null);
  const prevPointerXRef = useRef<number | null>(null);

  const visibleGarments = useMemo(
    () =>
      selectedKind === "All pieces"
        ? railGarments
        : railGarments.filter((g) => g.kind === selectedKind),
    [selectedKind]
  );

  const kindCounts = useMemo(() => {
    const counts: Record<string, number> = { "All pieces": railGarments.length };
    railGarments.forEach((g) => {
      counts[g.kind] = (counts[g.kind] ?? 0) + 1;
    });
    return counts;
  }, []);

  useEffect(() => {
    physicsRef.current = visibleGarments.map((_, idx) => ({
      angle: (idx % 2 === 0 ? 1 : -1) * 5.5,
      angVel: 0,
      shiftX: 0,
    }));
  }, [visibleGarments]);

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
    if (!isInView || inspected) return;
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.innerWidth < 768)
    ) {
      return;
    }

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.04, Math.max(0.001, (now - last) / 1000));
      last = now;
      const list = physicsRef.current;
      const count = list.length;
      const pNorm = pointerNormXRef.current;

      for (let i = 0; i < count; i++) {
        const item = list[i];
        if (!item) continue;
        const spring = -26 * item.angle - 3.8 * item.angVel;
        item.angVel += spring * dt;
        item.angle += item.angVel * dt;

        let targetShift = 0;
        if (pNorm !== null && count > 1) {
          const itemNorm = (i + 0.5) / count;
          const dist = itemNorm - pNorm;
          if (Math.abs(dist) < 0.24) {
            const push = (1 - Math.abs(dist) / 0.24) * 18;
            targetShift = dist >= 0 ? push : -push;
          }
        }
        item.shiftX += (targetShift - item.shiftX) * Math.min(1, dt * 10);
      }

      for (let i = 0; i < count - 1; i++) {
        const a = list[i];
        const b = list[i + 1];
        if (!a || !b) continue;
        const diff = a.angle - b.angle;
        if (Math.abs(diff) > 3.5) {
          const impulse = diff * 0.14 * dt * 12;
          a.angVel -= impulse;
          b.angVel += impulse;
        }
      }

      for (let i = 0; i < count; i++) {
        const el = hangerElsRef.current[i];
        const st = list[i];
        if (!el || !st) continue;
        const skew = st.angle * 0.28;
        el.style.transform = `translate3d(${st.shiftX.toFixed(2)}px, 0, 0) rotate(${st.angle.toFixed(2)}deg) skewX(${skew.toFixed(2)}deg)`;
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [isInView, inspected, visibleGarments.length]);

  const handleRailPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const track = railTrackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const norm = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    pointerNormXRef.current = norm;

    const prevX = prevPointerXRef.current;
    prevPointerXRef.current = e.clientX;
    if (prevX === null) return;

    const vx = Math.max(-45, Math.min(45, e.clientX - prevX));
    const count = physicsRef.current.length;
    physicsRef.current.forEach((st, idx) => {
      const itemNorm = (idx + 0.5) / Math.max(1, count);
      const dist = Math.abs(itemNorm - norm);
      if (dist < 0.2) st.angVel += vx * (1 - dist / 0.2) * 1.4;
    });
  };

  const handleRailPointerLeave = () => {
    pointerNormXRef.current = null;
    prevPointerXRef.current = null;
  };

  const openGarment = (g: RailGarment) => {
    setInspected(g);
    setInspectSide("front");
    setSelectedSize(g.sizes[0] ?? "");
  };

  const scrollKindsBar = (dir: -1 | 1) => {
    const bar = sectionRef.current?.querySelector<HTMLElement>(".rail-kind-scroll");
    bar?.scrollBy({ left: dir * 220, behavior: "smooth" });
  };

  const formatPrice = (amount: number) =>
    `${clothesRailCopy.currencySymbol}${amount.toLocaleString("en-IN")}`;

  return (
    <section
      ref={sectionRef}
      id={id}
      data-cloth-section
      aria-label={`${clothesRailCopy.headingLead} ${clothesRailCopy.headingShine}`}
      className={`cloth-section cloth-section--white rail-section ${
        isDraped ? "is-draped" : ""
      }`}
    >
      <div className="rail-shell">
        <header className="rail-header">
          <p className="rail-eyebrow">{clothesRailCopy.eyebrow}</p>
          <ShineHeading
            lead={clothesRailCopy.headingLead}
            shine={clothesRailCopy.headingShine}
            as="h2"
          />
          <p className="rail-subtitle">{clothesRailCopy.subtitle}</p>
        </header>

        <div
          ref={railTrackRef}
          className={`rail-stage ${isDraped ? "has-ridden-in" : ""}`}
          onPointerMove={handleRailPointerMove}
          onPointerLeave={handleRailPointerLeave}
        >
          <div className="rail-brass-bar" aria-hidden="true" />
          <div key={selectedKind} className="rail-hangers-row">
            {visibleGarments.map((garment, idx) => (
              <button
                key={garment.id}
                ref={(el) => {
                  hangerElsRef.current[idx] = el;
                }}
                type="button"
                aria-label={garment.name}
                className="rail-hanger-item"
                style={{ "--hanger-index": idx } as React.CSSProperties}
                onClick={() => openGarment(garment)}
              >
                <svg viewBox="0 0 120 44" className="rail-hanger-svg" aria-hidden="true">
                  <path
                    d="M60 2 C66 2, 68 9, 60 12 L60 18"
                    fill="none"
                    stroke="#6e6764"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <line
                    x1="60"
                    y1="17"
                    x2="60"
                    y2="23"
                    stroke="#c9a45c"
                    strokeWidth="2"
                    strokeDasharray="2 2"
                  />
                  <path
                    d="M60 22 L12 40 L16 43 L60 29 L104 43 L108 40 Z"
                    fill="#9b6638"
                    stroke="#6e421e"
                    strokeWidth="1.2"
                  />
                </svg>

                <span className="rail-sheet">
                  <img
                    src={garment.picture}
                    alt={garment.name}
                    loading="lazy"
                    draggable={false}
                    className="rail-sheet-img"
                  />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="rail-filter-bar">
          <button
            type="button"
            className="rail-bar-arrow"
            aria-label={clothesRailCopy.prevRailLabel}
            onClick={() => scrollKindsBar(-1)}
          >
            <ChevronLeft size={15} />
          </button>

          <div className="rail-kind-scroll" role="group" aria-label={clothesRailCopy.eyebrow}>
            {RAIL_KINDS.map((kind) => {
              const active = selectedKind === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={active}
                  className={`rail-kind-pill ${active ? "is-active" : ""}`}
                  onClick={() => {
                    setInspected(null);
                    setSelectedKind(kind);
                  }}
                >
                  <span>{kind}</span>
                  <span className="rail-kind-count">{kindCounts[kind] ?? 0}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="rail-bar-arrow"
            aria-label={clothesRailCopy.nextRailLabel}
            onClick={() => scrollKindsBar(1)}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {inspected && (
        <div
          className="rail-inspect-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={inspected.name}
          onClick={() => setInspected(null)}
        >
          <div className="rail-inspect-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="rail-inspect-close"
              aria-label={clothesRailCopy.returnToRailLabel}
              onClick={() => setInspected(null)}
            >
              <X size={18} />
            </button>

            <div className="rail-inspect-media">
              <img
                src={inspectSide === "front" ? inspected.picture : inspected.backPicture}
                alt={inspected.name}
                className={`rail-inspect-img ${inspectSide === "back" ? "is-back" : ""}`}
              />
              <div className="rail-side-toggle">
                <button
                  type="button"
                  className={`rail-side-btn ${inspectSide === "front" ? "is-active" : ""}`}
                  onClick={() => setInspectSide("front")}
                >
                  {clothesRailCopy.frontLabel}
                </button>
                <button
                  type="button"
                  className={`rail-side-btn ${inspectSide === "back" ? "is-active" : ""}`}
                  onClick={() => setInspectSide("back")}
                >
                  <RotateCw size={12} aria-hidden="true" />
                  <span>{clothesRailCopy.backLabel}</span>
                </button>
              </div>
            </div>

            <div className="rail-inspect-body">
              <span className="rail-inspect-kind">{inspected.kind}</span>
              <h3 className="rail-inspect-name">{inspected.name}</h3>
              <p className="rail-inspect-note">{inspected.weaveNote}</p>
              <p className="rail-inspect-price">{formatPrice(inspected.price)}</p>

              <div className="rail-size-group">
                <span className="rail-size-label">{clothesRailCopy.sizeLabel}</span>
                <div className="rail-size-pills">
                  {inspected.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      aria-pressed={selectedSize === sz}
                      className={`rail-size-pill ${selectedSize === sz ? "is-active" : ""}`}
                      onClick={() => setSelectedSize(sz)}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rail-inspect-actions">
                <ClothButton
                  label={
                    bagIds.includes(inspected.id)
                      ? clothesRailCopy.addedToBagLabel
                      : clothesRailCopy.addToBagLabel
                  }
                  icon="plus"
                  onClick={() => onAddToBag(inspected)}
                />
                <Link
                  to={`/product/${inspected.id}`}
                  className="rail-reset-link"
                >
                  Details
                </Link>
                <button
                  type="button"
                  aria-label={clothesRailCopy.wishlistLabel}
                  aria-pressed={wishlistIds.includes(inspected.id)}
                  className={`try-look-wish-btn ${
                    wishlistIds.includes(inspected.id) ? "is-active" : ""
                  }`}
                  onClick={() => onToggleWishlist(inspected)}
                >
                  <Heart
                    size={16}
                    fill={wishlistIds.includes(inspected.id) ? "currentColor" : "none"}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
