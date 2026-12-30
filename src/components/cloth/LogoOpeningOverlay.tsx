import { useCallback, useEffect, useState } from "react";
import { openingConfig } from "../../data/sections/opening";
import AruviLogoMark, { type LogoOpeningPhase } from "./AruviLogoMark";
import ClothButton from "./ClothButton";

interface LogoOpeningOverlayProps {
  heroId: string;
  onComplete?: () => void;
}

export default function LogoOpeningOverlay({
  heroId,
  onComplete,
}: LogoOpeningOverlayProps) {
  const [phase, setPhase] = useState<LogoOpeningPhase>(() => {
    if (typeof window !== "undefined") {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return "done";
      }
    }
    return "thread";
  });

  const finishToHero = useCallback(() => {
    const heroEl = document.getElementById(heroId);
    if (heroEl) {
      window.scrollTo({ top: heroEl.offsetTop, behavior: "auto" });
    }
    setPhase("done");
    onComplete?.();
  }, [heroId, onComplete]);

  useEffect(() => {
    if (phase === "done") return;

    const timers: number[] = [];
    timers.push(window.setTimeout(() => setPhase("snap"), 900));
    timers.push(window.setTimeout(() => setPhase("details"), 1550));
    timers.push(window.setTimeout(() => setPhase("silk-fall"), 2450));
    timers.push(
      window.setTimeout(() => {
        const heroEl = document.getElementById(heroId);
        if (heroEl) {
          window.scrollTo({ top: heroEl.offsetTop, behavior: "auto" });
        }
        setPhase("fly-to-menu");
      }, 3350)
    );
    timers.push(window.setTimeout(() => setPhase("silk-drop"), 4050));
    timers.push(
      window.setTimeout(() => {
        setPhase("done");
        onComplete?.();
      }, 4750)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [heroId, onComplete, phase === "done"]);

  if (phase === "done") return null;

  const borderRepeats = Array.from({ length: 8 }, (_, idx) => idx);
  const silkActive =
    phase === "silk-fall" || phase === "fly-to-menu" || phase === "silk-drop";
  const flyingToMenu = phase === "fly-to-menu" || phase === "silk-drop";
  const dropping = phase === "silk-drop";

  return (
    <div
      className={`aruvi-opening-overlay ${silkActive ? "has-silk" : ""} ${
        flyingToMenu ? "is-flying" : ""
      } ${dropping ? "is-dropping" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={openingConfig.ariaLabel}
    >
      <div className="aruvi-red-silk-curtain" aria-hidden="true">
        <div className="aruvi-red-silk-weave" />
        <div className="aruvi-red-silk-border">
          <div className="aruvi-border-track">
            {borderRepeats.map((n) => (
              <span key={n} className="aruvi-border-word">
                <span className="aruvi-border-diamond">◆</span>
                <span>{openingConfig.houseName}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="aruvi-opening-logo-slot">
        <AruviLogoMark
          houseName={openingConfig.houseName}
          estdLabel={openingConfig.estdLabel}
          estdYear={openingConfig.estdYear}
          mode="animated"
          phase={phase}
        />
      </div>

      <div className="aruvi-opening-skip">
        <ClothButton
          label={openingConfig.skipLabel}
          icon="arrow"
          onClick={finishToHero}
          className="cloth-pill-btn--compact"
        />
      </div>
    </div>
  );
}
