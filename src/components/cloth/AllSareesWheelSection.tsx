import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Plus } from "lucide-react";
import type { ClothItem } from "../../data/house";
import {
  allSareesCopy,
  COLOUR_FILTERS,
  KIND_FILTERS,
  matchesPriceFilter,
  PRICE_FILTERS,
  wheelSarees,
  type SareeColourFilter,
  type SareeKindFilter,
  type SareePriceFilter,
} from "../../data/sections/allSarees";
import ShineHeading from "./ShineHeading";

interface AllSareesWheelSectionProps {
  id: string;
  isDraped: boolean;
  wishlistIds: string[];
  bagIds: string[];
  onToggleWishlist: (item: ClothItem) => void;
  onAddToBag: (item: ClothItem) => void;
}

function wrapSigned(value: number, total: number): number {
  if (total <= 1) return 0;
  let v = ((value % total) + total) % total;
  if (v > total / 2) v -= total;
  return v;
}

export default function AllSareesWheelSection({
  id,
  isDraped,
  wishlistIds,
  bagIds,
  onToggleWishlist,
  onAddToBag,
}: AllSareesWheelSectionProps) {
  const [kindFilter, setKindFilter] = useState<SareeKindFilter>("All");
  const [colourFilter, setColourFilter] = useState<SareeColourFilter>("All");
  const [priceFilter, setPriceFilter] = useState<SareePriceFilter>("All");
  const [wheelPos, setWheelPos] = useState(1);

  const dragRef = useRef<{ startX: number; startPos: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const filtered = useMemo(
    () =>
      wheelSarees.filter(
        (s) =>
          (kindFilter === "All" || s.kind === kindFilter) &&
          (colourFilter === "All" || s.colourGroup === colourFilter) &&
          matchesPriceFilter(s.price, priceFilter)
      ),
    [kindFilter, colourFilter, priceFilter]
  );

  const isKindAvailable = (k: SareeKindFilter) =>
    wheelSarees.some(
      (s) =>
        (k === "All" || s.kind === k) &&
        (colourFilter === "All" || s.colourGroup === colourFilter) &&
        matchesPriceFilter(s.price, priceFilter)
    );

  const isColourAvailable = (c: SareeColourFilter) =>
    wheelSarees.some(
      (s) =>
        (kindFilter === "All" || s.kind === kindFilter) &&
        (c === "All" || s.colourGroup === c) &&
        matchesPriceFilter(s.price, priceFilter)
    );

  const isPriceAvailable = (p: SareePriceFilter) =>
    wheelSarees.some(
      (s) =>
        (kindFilter === "All" || s.kind === kindFilter) &&
        (colourFilter === "All" || s.colourGroup === colourFilter) &&
        matchesPriceFilter(s.price, p)
    );

  const total = filtered.length;
  const stepWheel = (delta: number) => {
    if (total <= 1) return;
    setWheelPos((prev) => prev + delta);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    dragRef.current = { startX: e.clientX, startPos: wheelPos };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current || total <= 1) return;
    const dx = e.clientX - dragRef.current.startX;
    setWheelPos(dragRef.current.startPos - dx / 270);
  };

  const handlePointerUp = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setIsDragging(false);
    setWheelPos((prev) => Math.round(prev));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepWheel(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepWheel(1);
    }
  };

  const formatPrice = (amount: number) =>
    `${allSareesCopy.currencySymbol}${amount.toLocaleString("en-IN")}`;

  return (
    <section
      ref={undefined}
      id={id}
      data-cloth-section
      aria-label={`${allSareesCopy.headingLead} ${allSareesCopy.headingShine}`}
      className={`cloth-section cloth-section--white wheel-section ${
        isDraped ? "is-draped" : ""
      }`}
    >
      <div className="wheel-shell">
        <header className="wheel-header">
          <div>
            <p className="wheel-eyebrow">{allSareesCopy.eyebrow}</p>
            <ShineHeading
              lead={allSareesCopy.headingLead}
              shine={allSareesCopy.headingShine}
              as="h2"
            />
          </div>

          <div className="wheel-arrows">
            <button
              type="button"
              className="wheel-arrow-btn"
              aria-label={allSareesCopy.prevLabel}
              onClick={() => stepWheel(-1)}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="wheel-arrow-btn"
              aria-label={allSareesCopy.nextLabel}
              onClick={() => stepWheel(1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </header>

        <div className="wheel-filters">
          <div className="wheel-kind-pills" role="group" aria-label={allSareesCopy.eyebrow}>
            {KIND_FILTERS.map((kind) => {
              const available = isKindAvailable(kind);
              const active = kindFilter === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  disabled={!available}
                  aria-pressed={active}
                  className={`wheel-filter-pill ${active ? "is-active" : ""}`}
                  onClick={() => {
                    setKindFilter(kind);
                    setWheelPos(0);
                  }}
                >
                  {kind}
                </button>
              );
            })}
          </div>

          <div className="wheel-select-group">
            <label className="wheel-select-wrap">
              <span className="wheel-select-label">{allSareesCopy.colourLabel}</span>
              <select
                value={colourFilter}
                onChange={(e) => {
                  setColourFilter(e.target.value as SareeColourFilter);
                  setWheelPos(0);
                }}
                className="wheel-select"
              >
                {COLOUR_FILTERS.map((c) => (
                  <option key={c} value={c} disabled={!isColourAvailable(c)}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="wheel-select-wrap">
              <span className="wheel-select-label">{allSareesCopy.priceLabel}</span>
              <select
                value={priceFilter}
                onChange={(e) => {
                  setPriceFilter(e.target.value as SareePriceFilter);
                  setWheelPos(0);
                }}
                className="wheel-select"
              >
                {PRICE_FILTERS.map((p) => (
                  <option key={p} value={p} disabled={!isPriceAvailable(p)}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label={allSareesCopy.wheelAriaLabel}
          className={`wheel-stage ${isDragging ? "is-dragging" : ""}`}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {filtered.map((saree, idx) => {
            const dist = wrapSigned(idx - wheelPos, total);
            const absDist = Math.abs(dist);
            const visible = absDist <= 2.6;
            const isCenter = absDist < 0.45;
            const xPct = dist * 106;
            const yPx = dist * dist * 18;
            const rotDeg = dist * 7.5;
            const scale = isCenter ? 1.04 : Math.max(0.84, 1 - absDist * 0.06);
            const isWishlisted = wishlistIds.includes(saree.id);
            const isInBag = bagIds.includes(saree.id);

            return (
              <article
                key={saree.id}
                className={`wheel-card ${isCenter ? "is-center" : ""}`}
                style={{
                  zIndex: Math.round(30 - absDist * 5),
                  opacity: visible ? 1 : 0,
                  pointerEvents: visible ? "auto" : "none",
                  transform: `translate3d(calc(-50% + ${xPct}%), calc(-46% + ${yPx}px), 0) rotate(${rotDeg}deg) scale(${scale})`,
                }}
              >
                <div className="wheel-card-surface" style={{ background: saree.cardGradient }}>
                  <svg viewBox="0 0 200 200" className="wheel-card-halo" aria-hidden="true">
                    <circle cx="100" cy="100" r="82" strokeDasharray="4 6" />
                    <circle cx="100" cy="100" r="64" strokeDasharray="2 5" />
                    <circle cx="100" cy="100" r="46" />
                    <path d="M100 12 L106 32 L100 40 L94 32 Z M100 188 L106 168 L100 160 L94 168 Z M12 100 L32 106 L40 100 L32 94 Z M188 100 L168 106 L160 100 L168 94 Z" />
                  </svg>
                  <div className="wheel-card-zari" aria-hidden="true" />
                  <div className="wheel-card-footer" style={{ background: saree.baseBg }}>
                    <div className="wheel-card-info">
                      <h3 className="wheel-card-name">{saree.name}</h3>
                      <p className="wheel-card-price">{formatPrice(saree.price)}</p>
                    </div>
                    <div className="wheel-card-actions">
                      <button
                        type="button"
                        aria-label={`${allSareesCopy.wishlistLabel}: ${saree.name}`}
                        aria-pressed={isWishlisted}
                        className={`wheel-card-icon ${isWishlisted ? "is-active" : ""}`}
                        onClick={() => onToggleWishlist(saree)}
                      >
                        <Heart size={14} fill={isWishlisted ? "currentColor" : "none"} />
                      </button>
                      <button
                        type="button"
                        aria-label={
                          isInBag
                            ? `${allSareesCopy.addedToBagLabel}: ${saree.name}`
                            : `${allSareesCopy.addToBagLabel}: ${saree.name}`
                        }
                        aria-pressed={isInBag}
                        className={`wheel-card-icon wheel-card-icon--plus ${
                          isInBag ? "is-in-bag" : ""
                        }`}
                        onClick={() => onAddToBag(saree)}
                      >
                        <Plus size={15} strokeWidth={2.5} />
                      </button>
                    </div>
                  </div>
                </div>
                <img
                  src={saree.picture}
                  alt={saree.name}
                  loading="lazy"
                  draggable={false}
                  className="wheel-card-woman"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
