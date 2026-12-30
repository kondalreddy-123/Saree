import { useEffect, useRef, useState } from "react";
import { RotateCcw, X } from "lucide-react";
import type { ClothItem } from "../../data/house";
import { loomCopy, loomSilks, type LoomSilkItem } from "../../data/sections/loom";
import { sceneDirector } from "../../lib/clothScene/sceneDirector";
import ClothButton from "./ClothButton";
import ShineHeading from "./ShineHeading";

interface LoomSectionProps {
  id: string;
  isDraped: boolean;
  bagIds: string[];
  onAddItemsToBag: (items: ClothItem[]) => void;
}

interface WovenBand {
  hex: string;
  accentHex: string;
  pattern: LoomSilkItem["pattern"];
  borderHex: string;
}

export default function LoomSection({
  id,
  isDraped,
  bagIds,
  onAddItemsToBag,
}: LoomSectionProps) {
  const [picks, setPicks] = useState<(LoomSilkItem | null)[]>([loomSilks[0] ?? null, null, null]);
  const [sceneFailed, setSceneFailed] = useState(false);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shuttleXRef = useRef(0.5);
  const lastShuttleSideRef = useRef<"left" | "right">("left");
  const bandsRef = useRef<WovenBand[]>(
    Array.from({ length: 18 }, () => ({
      hex: loomSilks[6]?.hex ?? "#8c1628",
      accentHex: loomSilks[6]?.accentHex ?? "#edd08b",
      pattern: "butti",
      borderHex: loomSilks[0]?.hex ?? "#9b1b42",
    }))
  );
  const picksRef = useRef<(LoomSilkItem | null)[]>(picks);
  picksRef.current = picks;

  const chosenCount = picks.filter(Boolean).length;
  const isComplete = chosenCount === 3;
  const chosenSilks = picks.filter((p): p is LoomSilkItem => Boolean(p));
  const fullSum = chosenSilks.reduce((acc, s) => acc + s.price, 0);
  const discountedSum = Math.round(fullSum * 0.9);
  const allThreeInBag = isComplete && chosenSilks.every((s) => bagIds.includes(s.id));

  const pushBandAtWeavingEdge = (customPicks?: (LoomSilkItem | null)[]) => {
    const activePicks = customPicks ?? picksRef.current;
    const borderSilk = activePicks[0] ?? loomSilks[0];
    const bodySilk = activePicks[1] ?? borderSilk;
    const palluSilk = activePicks[2];
    const frontSilk = palluSilk ?? bodySilk;

    bandsRef.current.unshift({
      hex: frontSilk.hex,
      accentHex: frontSilk.accentHex,
      pattern: frontSilk.pattern,
      borderHex: borderSilk.hex,
    });
    if (bandsRef.current.length > 22) bandsRef.current.pop();
  };

  const handlePickSilk = (silk: LoomSilkItem) => {
    const existingIdx = picks.findIndex((p) => p?.id === silk.id);
    if (existingIdx !== -1) {
      const next = [...picks];
      next[existingIdx] = null;
      setPicks(next);
      return;
    }
    const emptyIdx = picks.findIndex((p) => p === null);
    if (emptyIdx === -1) return;
    const next = [...picks];
    next[emptyIdx] = silk;
    setPicks(next);
    pushBandAtWeavingEdge(next);
    pushBandAtWeavingEdge(next);
  };

  const clearSlot = (slotIdx: number) => {
    const next = [...picks];
    next[slotIdx] = null;
    setPicks(next);
  };

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const unregister = sceneDirector.register({
      id,
      element: host,
      canvas,
      contextType: "2d",
      draw: (frame) => {
        const ctx = frame.ctx;
        if (!ctx) return;
        const { width, height, pointer } = frame;
        ctx.clearRect(0, 0, width, height);

        const nextShuttle = Math.max(0.08, Math.min(0.92, 0.5 + pointer.smoothX * 0.48));
        if (nextShuttle < 0.34 && lastShuttleSideRef.current === "right") {
          lastShuttleSideRef.current = "left";
          pushBandAtWeavingEdge();
        } else if (nextShuttle > 0.66 && lastShuttleSideRef.current === "left") {
          lastShuttleSideRef.current = "right";
          pushBandAtWeavingEdge();
        }
        shuttleXRef.current = nextShuttle;

        const farTopY = height * 0.08;
        const farHalfW = width * 0.24;
        const beamY = height * 0.38;
        const nearHalfW = width * 0.4;
        const cx = width * 0.5;
        const clothBottomY = height * 0.96;

        ctx.strokeStyle = "#5c3419";
        ctx.lineWidth = 8;
        ctx.strokeRect(cx - farHalfW, farTopY, farHalfW * 2, beamY - farTopY);

        const threadCount = frame.qualityTier === 0 ? 18 : 34;
        for (let i = 0; i <= threadCount; i++) {
          const t = i / threadCount;
          ctx.beginPath();
          ctx.moveTo(cx - farHalfW + t * farHalfW * 2, farTopY + 12);
          ctx.lineTo(cx - nearHalfW + t * nearHalfW * 2, beamY);
          ctx.lineWidth = 1.1;
          ctx.strokeStyle =
            i % 4 === 0
              ? picksRef.current[0]?.accentHex ?? "#c9a45c"
              : i % 2 === 0
              ? picksRef.current[1]?.hex ?? "#2d5f63"
              : "#8c1628";
          ctx.stroke();
        }

        const beamGrad = ctx.createLinearGradient(0, beamY - 12, 0, beamY + 12);
        beamGrad.addColorStop(0, "#9c6234");
        beamGrad.addColorStop(0.5, "#74441f");
        beamGrad.addColorStop(1, "#4a2910");
        ctx.fillStyle = beamGrad;
        ctx.fillRect(cx - nearHalfW - 24, beamY - 11, (nearHalfW + 24) * 2, 22);

        ctx.fillStyle = "#593216";
        ctx.fillRect(cx - nearHalfW - 18, beamY + 11, 18, clothBottomY - beamY);
        ctx.fillRect(cx + nearHalfW, beamY + 11, 18, clothBottomY - beamY);

        const bands = bandsRef.current;
        const bandH = (clothBottomY - beamY) / bands.length;
        const clothW = nearHalfW * 2 - 14;
        const clothLeft = cx - clothW / 2;

        bands.forEach((b, idx) => {
          const y = beamY + idx * bandH;
          ctx.fillStyle = b.hex;
          ctx.fillRect(clothLeft, y, clothW, bandH + 1);
          ctx.fillStyle = b.borderHex;
          ctx.fillRect(clothLeft, y, 24, bandH + 1);
          ctx.fillRect(clothLeft + clothW - 24, y, 24, bandH + 1);
          ctx.fillStyle = b.accentHex;
          ctx.fillRect(clothLeft + 24, y, 4, bandH + 1);
          ctx.fillRect(clothLeft + clothW - 28, y, 4, bandH + 1);

          if (b.pattern === "checks") {
            ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
            for (let c = 0; c < 6; c++) {
              if ((c + idx) % 2 === 0) {
                ctx.fillRect(clothLeft + 36 + c * ((clothW - 72) / 6), y, 16, bandH);
              }
            }
          } else if (b.pattern === "butti" && idx % 2 === 0) {
            ctx.fillStyle = b.accentHex;
            for (let c = 0; c < 5; c++) {
              ctx.beginPath();
              ctx.arc(clothLeft + 62 + c * ((clothW - 124) / 4), y + bandH * 0.5, 3.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        });

        const shuttleX = cx - nearHalfW + nextShuttle * (nearHalfW * 2);
        const shuttleY = beamY - 24;
        ctx.save();
        ctx.translate(shuttleX, shuttleY);
        ctx.fillStyle = "#8a5228";
        ctx.beginPath();
        ctx.ellipse(0, 0, 34, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = picksRef.current[chosenCount - 1]?.accentHex ?? "#edd08b";
        ctx.fillRect(-12, -3, 24, 6);
        ctx.restore();
      },
      onError: () => setSceneFailed(true),
    });

    return unregister;
  }, [id, chosenCount]);

  const formatPrice = (amount: number) =>
    `${loomCopy.currencySymbol}${amount.toLocaleString("en-IN")}`;
  const promptIndex = Math.min(3, chosenCount) as 0 | 1 | 2 | 3;

  return (
    <section
      id={id}
      data-cloth-section
      aria-label={`${loomCopy.headingLead} ${loomCopy.headingShine}`}
      className={`cloth-section cloth-section--white loom-section ${
        isDraped ? "is-draped" : ""
      }`}
    >
      <div className="loom-shell">
        <div className="loom-controls-col">
          <header className="loom-header">
            <p className="loom-eyebrow">{loomCopy.eyebrow}</p>
            <ShineHeading lead={loomCopy.headingLead} shine={loomCopy.headingShine} as="h2" />
            <p className="loom-subtitle">{loomCopy.subtitle}</p>
          </header>

          <div className="loom-slots">
            {loomCopy.slotLabels.map((slotLabel, idx) => {
              const silk = picks[idx];
              return (
                <div key={slotLabel} className={`loom-slot ${silk ? "is-filled" : ""}`}>
                  <span
                    className="loom-slot-swatch"
                    style={silk ? { backgroundColor: silk.hex, borderColor: silk.accentHex } : undefined}
                  />
                  <span className="loom-slot-tag">{slotLabel}</span>
                  <span className="loom-slot-name">{silk ? silk.name : loomCopy.waitingLabel}</span>
                  {silk && (
                    <button
                      type="button"
                      aria-label={`${loomCopy.clearSlotLabel}: ${silk.name}`}
                      className="loom-slot-clear"
                      onClick={() => clearSlot(idx)}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="loom-picker">
            <p className="loom-picker-prompt">{loomCopy.pickPrompts[promptIndex]}</p>
            <div className="loom-swatch-row">
              {loomSilks.map((silk) => {
                const slotIdx = picks.findIndex((p) => p?.id === silk.id);
                const isPicked = slotIdx !== -1;
                return (
                  <button
                    key={silk.id}
                    type="button"
                    aria-label={silk.name}
                    aria-pressed={isPicked}
                    className={`loom-swatch-btn ${isPicked ? "is-picked" : ""}`}
                    onClick={() => handlePickSilk(silk)}
                  >
                    <img src={silk.picture} alt={silk.name} loading="lazy" className="loom-swatch-img" />
                    {isPicked && <span className="loom-swatch-num">{slotIdx + 1}</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="loom-summary">
            <div className="loom-price-group">
              <strong className="loom-price-final">{formatPrice(discountedSum)}</strong>
              {fullSum > 0 && <span className="loom-price-strike">{formatPrice(fullSum)}</span>}
              <span className="loom-price-note">
                {isComplete ? loomCopy.readyNote : `${3 - chosenCount} ${loomCopy.moreToWeaveSuffix}`}
              </span>
            </div>

            {isComplete && (
              <div className="loom-actions">
                <ClothButton
                  label={allThreeInBag ? loomCopy.addedAllThreeLabel : loomCopy.addAllThreeLabel}
                  icon="plus"
                  onClick={() =>
                    onAddItemsToBag(
                      chosenSilks.map((s) => ({ ...s, price: Math.round(s.price * 0.9) }))
                    )
                  }
                />
                <button type="button" className="loom-reset-btn" onClick={() => setPicks([null, null, null])}>
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>{loomCopy.weaveAnotherLabel}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div ref={hostRef} data-scene-id={id} className={`loom-canvas-col ${isComplete ? "is-lifted" : ""}`}>
          {sceneFailed ? (
            <img
              src={picks[chosenCount - 1]?.picture ?? loomSilks[0].picture}
              alt={picks[chosenCount - 1]?.name ?? loomSilks[0].name}
              className="loom-fallback-img"
            />
          ) : (
            <canvas ref={canvasRef} className="loom-canvas" />
          )}
        </div>
      </div>
    </section>
  );
}
