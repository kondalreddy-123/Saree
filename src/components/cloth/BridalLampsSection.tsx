import { useRef, useState } from "react";
import { Flame, Heart } from "lucide-react";
import type { ClothItem } from "../../data/house";
import { bridalLamps, bridalLampsCopy } from "../../data/sections/bridalLamps";
import ClothButton from "./ClothButton";
import ShineHeading from "./ShineHeading";

interface BridalLampsSectionProps {
  id: string;
  isDraped: boolean;
  wishlistIds: string[];
  bagIds: string[];
  onToggleWishlist: (item: ClothItem) => void;
  onAddToBag: (item: ClothItem) => void;
}

const PETAL_INDICES = Array.from({ length: 12 }, (_, i) => i);

export default function BridalLampsSection({
  id,
  isDraped,
  wishlistIds,
  bagIds,
  onToggleWishlist,
  onAddToBag,
}: BridalLampsSectionProps) {
  const [litIds, setLitIds] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [pointerActive, setPointerActive] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);

  const lightLamp = (idx: number) => {
    const lamp = bridalLamps[idx];
    if (!lamp) return;
    setActiveIndex(idx);
    setLitIds((prev) => (prev.includes(lamp.id) ? prev : [...prev, lamp.id]));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--lamp-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--lamp-y", `${e.clientY - rect.top}px`);
    if (!pointerActive) setPointerActive(true);
  };

  const activeBride = activeIndex !== null ? bridalLamps[activeIndex] : null;
  const litCount = litIds.length;
  const totalLamps = bridalLamps.length;
  const formatPrice = (amount: number) =>
    `${bridalLampsCopy.currencySymbol}${amount.toLocaleString("en-IN")}`;

  return (
    <section
      ref={sectionRef}
      id={id}
      data-cloth-section
      aria-label={`${bridalLampsCopy.headingLead} ${bridalLampsCopy.headingShine}`}
      className={`cloth-section cloth-section--bridal bridal-section ${
        isDraped ? "is-draped" : ""
      } ${litCount > 0 ? "has-lit" : ""}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointerActive(false)}
    >
      <div className="bridal-corridor-bg" aria-hidden="true" />
      <div className={`bridal-pointer-glow ${pointerActive ? "is-active" : ""}`} aria-hidden="true" />
      <div className={`bridal-pointer-flame ${pointerActive ? "is-active" : ""}`} aria-hidden="true" />
      <div className="bridal-petals" aria-hidden="true">
        {PETAL_INDICES.map((i) => (
          <span key={i} className="bridal-petal" style={{ "--petal-index": i } as React.CSSProperties} />
        ))}
      </div>

      <div className="bridal-shell">
        <div className="bridal-main-grid">
          <div className="bridal-left-col">
            <p className="bridal-eyebrow">{bridalLampsCopy.eyebrow}</p>
            <ShineHeading
              lead={bridalLampsCopy.headingLead}
              shine={bridalLampsCopy.headingShine}
              as="h2"
            />
            <p className="bridal-subtitle">{bridalLampsCopy.subtitle}</p>

            <div className="bridal-flame-counter" role="status">
              <div className="bridal-flame-dots" aria-hidden="true">
                {bridalLamps.map((lamp) => {
                  const isLit = litIds.includes(lamp.id);
                  return (
                    <Flame
                      key={lamp.id}
                      size={14}
                      className={`bridal-flame-dot ${isLit ? "is-lit" : ""}`}
                      fill={isLit ? "currentColor" : "none"}
                    />
                  );
                })}
              </div>
              <span className="bridal-flame-text">
                {litCount} / {totalLamps} {bridalLampsCopy.ofTotalSuffix}
              </span>
            </div>
          </div>

          <div className="bridal-arch-col">
            <div className={`bridal-marigold-arch ${activeBride ? "is-lit" : ""}`}>
              <div className="bridal-arch-garland" aria-hidden="true" />
              <div className="bridal-arch-inner">
                {activeBride ? (
                  <img key={activeBride.id} src={activeBride.picture} alt={activeBride.name} className="bridal-bride-img" />
                ) : (
                  <p className="bridal-unlit-note">{bridalLampsCopy.unlitPrompt}</p>
                )}
              </div>
            </div>
          </div>

          <div className="bridal-right-col">
            {activeBride && (
              <div className="bridal-saree-card">
                <h3 className="bridal-saree-name">{activeBride.name}</h3>
                <p className="bridal-saree-sub">{activeBride.subline}</p>
                <p className="bridal-saree-price">{formatPrice(activeBride.price)}</p>
                <div className="bridal-saree-actions">
                  <ClothButton
                    label={
                      bagIds.includes(activeBride.id)
                        ? bridalLampsCopy.addedToBagLabel
                        : bridalLampsCopy.addToBagLabel
                    }
                    icon="plus"
                    onClick={() => onAddToBag(activeBride)}
                  />
                  <button
                    type="button"
                    aria-label={bridalLampsCopy.wishlistLabel}
                    aria-pressed={wishlistIds.includes(activeBride.id)}
                    className={`hanging-wish-btn ${
                      wishlistIds.includes(activeBride.id) ? "is-active" : ""
                    }`}
                    onClick={() => onToggleWishlist(activeBride)}
                  >
                    <Heart
                      size={16}
                      fill={wishlistIds.includes(activeBride.id) ? "currentColor" : "none"}
                    />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bridal-lamps-row" role="group" aria-label={bridalLampsCopy.subtitle}>
          {bridalLamps.map((lamp, idx) => {
            const isLit = litIds.includes(lamp.id);
            const isCurrent = activeIndex === idx;
            return (
              <button
                key={lamp.id}
                type="button"
                aria-label={lamp.lampLabel}
                aria-pressed={isLit}
                className={`bridal-lamp-btn ${isLit ? "is-lit" : ""} ${
                  isCurrent ? "is-current" : ""
                }`}
                onPointerEnter={() => lightLamp(idx)}
                onClick={() => lightLamp(idx)}
              >
                <span className="bridal-lamp-aura" aria-hidden="true" />
                <span className="bridal-lamp-wick" aria-hidden="true" />
                <svg viewBox="0 0 64 96" className="bridal-lamp-svg" aria-hidden="true">
                  <path
                    d="M32 10 L35 20 L29 20 Z M16 26 C22 36, 42 36, 48 26 L44 23 L20 23 Z M29 34 L35 34 L36 74 L28 74 Z M14 86 L50 86 L44 74 L20 74 Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
