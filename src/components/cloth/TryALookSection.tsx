import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Plus } from "lucide-react";
import type { ClothItem } from "../../data/house";
import { lookProfiles, tryALookCopy, type LookPiece } from "../../data/sections/tryALook";
import ClothButton from "./ClothButton";
import ShineHeading from "./ShineHeading";

interface TryALookSectionProps {
  id: string;
  isDraped: boolean;
  wishlistIds: string[];
  bagIds: string[];
  onToggleWishlist: (item: ClothItem) => void;
  onAddItemsToBag: (items: ClothItem[]) => void;
}

function circularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function TryALookSection({
  id,
  isDraped,
  wishlistIds,
  bagIds,
  onToggleWishlist,
  onAddItemsToBag,
}: TryALookSectionProps) {
  const [activeIndex, setActiveIndex] = useState(3);
  const [inspectedPiece, setInspectedPiece] = useState<LookPiece | null>(null);
  const dragStartX = useRef<number | null>(null);

  const total = lookProfiles.length;
  const activeLook = lookProfiles[activeIndex] ?? lookProfiles[0];
  const fullPrice = activeLook.pieces.reduce((sum, p) => sum + p.price, 0);
  const discountedPrice = Math.round(fullPrice * 0.9);
  const allSixInBag = activeLook.pieces.every((p) => bagIds.includes(p.id));
  const lookWishlisted = wishlistIds.includes(activeLook.id);

  const stepLine = (delta: number) => {
    setInspectedPiece(null);
    setActiveIndex((prev) => (((prev + delta) % total) + total) % total);
  };

  const handlePointerDownLine = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUpLine = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) < 38) return;
    stepLine(dx < 0 ? 1 : -1);
  };

  const formatPrice = (amount: number) =>
    `${tryALookCopy.currencySymbol}${amount.toLocaleString("en-IN")}`;

  return (
    <section
      id={id}
      data-cloth-section
      aria-label={`${tryALookCopy.headingLead} ${tryALookCopy.headingShine}`}
      className={`cloth-section cloth-section--white try-look-section ${
        isDraped ? "is-draped" : ""
      }`}
    >
      <div className="try-look-shell">
        <div className="try-look-stage-col">
          <header className="try-look-header">
            <p className="try-look-eyebrow">{tryALookCopy.eyebrow}</p>
            <ShineHeading
              lead={tryALookCopy.headingLead}
              shine={tryALookCopy.headingShine}
              as="h2"
            />
            <p className="try-look-sub">{tryALookCopy.subtitle}</p>
          </header>

          <div
            className={`try-look-lineup ${inspectedPiece ? "is-inspecting" : ""}`}
            onPointerDown={handlePointerDownLine}
            onPointerUp={handlePointerUpLine}
          >
            {lookProfiles.map((look, idx) => {
              const offset = circularOffset(idx, activeIndex, total);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const translateX = offset * 33;
              const translateY = -absOffset * 3.2;
              const scale = Math.max(0.42, 1 - absOffset * 0.16);
              const blurPx = absOffset === 0 ? 0 : Math.min(3.5, absOffset * 1.1);
              const opacity = inspectedPiece
                ? isCenter
                  ? 1
                  : 0
                : Math.max(0.18, 1 - absOffset * 0.22);

              const imgStyle: React.CSSProperties =
                isCenter && inspectedPiece
                  ? {
                      transformOrigin: `${inspectedPiece.wearX}% ${inspectedPiece.wearY}%`,
                      transform: `scale(${inspectedPiece.wearScale})`,
                    }
                  : { transformOrigin: "50% 40%", transform: "scale(1)" };

              return (
                <button
                  key={look.id}
                  type="button"
                  aria-label={look.name}
                  aria-pressed={isCenter}
                  className={`try-look-woman ${isCenter ? "is-center" : ""}`}
                  style={{
                    zIndex: 20 - absOffset,
                    opacity,
                    filter: blurPx > 0 ? `blur(${blurPx}px)` : "none",
                    transform: `translate3d(calc(-50% + ${translateX}%), ${translateY}%, 0) scale(${scale})`,
                  }}
                  onClick={() => {
                    if (!isCenter) {
                      setInspectedPiece(null);
                      setActiveIndex(idx);
                    }
                  }}
                >
                  <img
                    src={look.picture}
                    alt={look.name}
                    loading="lazy"
                    className="try-look-woman-img"
                    style={imgStyle}
                  />
                </button>
              );
            })}

            {inspectedPiece && (
              <div
                className="try-look-glide-piece"
                style={{ left: `${inspectedPiece.wearX}%`, top: `${inspectedPiece.wearY}%` }}
                aria-hidden="true"
              >
                <img src={inspectedPiece.picture} alt="" className="try-look-glide-img" />
              </div>
            )}
          </div>

          <div className="try-look-controls">
            <button
              type="button"
              className="try-look-arrow"
              aria-label={tryALookCopy.prevLabel}
              onClick={() => stepLine(-1)}
            >
              <ChevronLeft size={16} />
            </button>
            <div className="try-look-counter">
              <strong className="try-look-name">{activeLook.name}</strong>
              <span className="try-look-index">
                {activeIndex + 1} {tryALookCopy.ofTotalSeparator} {total}
              </span>
            </div>
            <button
              type="button"
              className="try-look-arrow"
              aria-label={tryALookCopy.nextLabel}
              onClick={() => stepLine(1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="try-look-pieces-col">
          <div className="try-look-pieces-grid">
            {activeLook.pieces.map((piece) => (
              <div
                key={piece.id}
                className={`try-look-piece ${inspectedPiece?.id === piece.id ? "is-active" : ""}`}
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover)").matches) setInspectedPiece(piece);
                }}
                onMouseLeave={() => {
                  if (window.matchMedia("(hover: hover)").matches) setInspectedPiece(null);
                }}
                onClick={() =>
                  setInspectedPiece((prev) => (prev?.id === piece.id ? null : piece))
                }
              >
                <img src={piece.picture} alt={piece.name} loading="lazy" className="try-look-piece-img" />
                <div className="try-look-piece-meta">
                  <div className="try-look-piece-text">
                    <span className="try-look-piece-name">{piece.name}</span>
                    <span className="try-look-piece-price">{formatPrice(piece.price)}</span>
                  </div>
                  <button
                    type="button"
                    aria-label={`${tryALookCopy.addPieceLabel}: ${piece.name}`}
                    className={`try-look-piece-add ${bagIds.includes(piece.id) ? "is-in-bag" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddItemsToBag([piece]);
                    }}
                  >
                    <Plus size={14} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="try-look-summary">
            <div className="try-look-totals">
              <div className="try-look-price-row">
                <strong className="try-look-price-final">{formatPrice(discountedPrice)}</strong>
                <span className="try-look-price-strike">{formatPrice(fullPrice)}</span>
              </div>
              <p className="try-look-bundle-note">{tryALookCopy.sixPiecesNote}</p>
            </div>

            <div className="try-look-actions">
              <ClothButton
                label={allSixInBag ? tryALookCopy.addedFullLookLabel : tryALookCopy.addFullLookLabel}
                icon="plus"
                onClick={() =>
                  onAddItemsToBag(
                    activeLook.pieces.map((p) => ({ ...p, price: Math.round(p.price * 0.9) }))
                  )
                }
              />
              <button
                type="button"
                aria-label={tryALookCopy.wishlistLabel}
                aria-pressed={lookWishlisted}
                className={`try-look-wish-btn ${lookWishlisted ? "is-active" : ""}`}
                onClick={() =>
                  onToggleWishlist({
                    id: activeLook.id,
                    name: activeLook.name,
                    price: discountedPrice,
                    picture: activeLook.picture,
                    colour: activeLook.colour,
                    kind: activeLook.kind,
                  })
                }
              >
                <Heart size={16} fill={lookWishlisted ? "currentColor" : "none"} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
