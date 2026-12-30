import { useEffect, useState } from "react";

export type LogoOpeningPhase =
  | "thread"
  | "snap"
  | "details"
  | "silk-fall"
  | "fly-to-menu"
  | "silk-drop"
  | "done";

interface AruviLogoMarkProps {
  houseName: string;
  estdLabel: string;
  estdYear: number;
  mode: "animated" | "still";
  phase?: LogoOpeningPhase;
}

const CARTOUCHE_PATH =
  "M 180 12 C 194 24, 212 26, 250 26 C 284 26, 304 28, 314 42 C 318 62, 330 74, 344 85 C 330 96, 318 108, 314 128 C 304 142, 284 144, 250 144 C 212 144, 194 146, 180 158 C 166 146, 148 144, 110 144 C 76 144, 56 142, 46 128 C 42 108, 30 96, 16 85 C 30 74, 42 62, 46 42 C 56 28, 76 26, 110 26 C 148 26, 166 24, 180 12 Z";

const INNER_CARTOUCHE_PATH =
  "M 180 19 C 193 30, 210 32, 248 32 C 280 32, 298 34, 307 46 C 311 64, 322 75, 334 85 C 322 95, 311 106, 307 124 C 298 136, 280 138, 248 138 C 210 138, 193 140, 180 151 C 167 140, 150 138, 112 138 C 80 138, 62 136, 53 124 C 49 106, 38 95, 26 85 C 38 75, 49 64, 53 46 C 62 34, 80 32, 112 32 C 150 32, 167 30, 180 19 Z";

export default function AruviLogoMark({
  houseName,
  estdLabel,
  estdYear,
  mode,
  phase = "details",
}: AruviLogoMarkProps) {
  const isStill = mode === "still";
  const snapped =
    isStill ||
    phase === "snap" ||
    phase === "details" ||
    phase === "silk-fall" ||
    phase === "fly-to-menu" ||
    phase === "silk-drop";

  const showDetails =
    isStill ||
    phase === "details" ||
    phase === "silk-fall" ||
    phase === "fly-to-menu" ||
    phase === "silk-drop";

  const [displayYear, setDisplayYear] = useState<number>(
    isStill ? estdYear : Math.max(1900, estdYear - 42)
  );

  useEffect(() => {
    if (isStill) {
      setDisplayYear(estdYear);
      return;
    }
    if (!showDetails) return;

    const startYear = Math.max(1900, estdYear - 42);
    const startTime = performance.now();
    const duration = 620;
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayYear(Math.round(startYear + (estdYear - startYear) * eased));
      if (t < 1) raf = window.requestAnimationFrame(step);
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [isStill, showDetails, estdYear]);

  const letters = houseName.split("");

  return (
    <div
      className={`aruvi-logo-mark ${isStill ? "is-still" : ""} ${
        snapped ? "is-snapped" : ""
      } ${showDetails ? "has-details" : ""}`}
    >
      <div className="aruvi-cartouche-wrap">
        <svg viewBox="0 0 360 170" className="aruvi-cartouche-svg" aria-hidden="true">
          {!isStill && (
            <line x1="-140" y1="85" x2="16" y2="85" className="aruvi-lead-thread" />
          )}
          <path d={CARTOUCHE_PATH} className="aruvi-cartouche-fill" />
          <path d={INNER_CARTOUCHE_PATH} className="aruvi-cartouche-gold" />
          <path d={CARTOUCHE_PATH} className="aruvi-cartouche-stitch" />
        </svg>

        <div className="aruvi-logo-letters" aria-label={houseName}>
          {letters.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className="aruvi-logo-letter"
              style={{ "--letter-index": idx } as React.CSSProperties}
            >
              {char}
            </span>
          ))}
        </div>

        <div className="aruvi-lotus-seal" aria-hidden="true">
          <svg viewBox="0 0 40 40" className="aruvi-lotus-svg">
            <circle cx="20" cy="20" r="17" className="aruvi-lotus-ring" />
            <path
              d="M20 9 C23 15, 23 21, 20 26 C17 21, 17 15, 20 9 Z M20 26 C15 24, 11 20, 11 15 C15 16, 18 20, 20 26 Z M20 26 C25 24, 29 20, 29 15 C25 16, 22 20, 20 26 Z"
              className="aruvi-lotus-petals"
            />
          </svg>
        </div>
      </div>

      <div className="aruvi-estd-row">
        <span className="aruvi-estd-label">{estdLabel}</span>
        <span className="aruvi-estd-year">{displayYear}</span>
      </div>
    </div>
  );
}
