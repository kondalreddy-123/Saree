import { useEffect, useRef, useState } from "react";
import { ribbonData } from "../../data/sections/ribbon";

export default function BottomHouseRibbon() {
  const [isPhone, setIsPhone] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerXRef = useRef<number | null>(null);
  const wobbleEnergyRef = useRef(0);

  useEffect(() => {
    const onResize = () => setIsPhone(window.innerWidth < 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (isPhone) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let time = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(38 * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      time += dt;
      wobbleEnergyRef.current *= Math.pow(0.08, dt);

      const w = window.innerWidth;
      const h = 38;
      ctx.clearRect(0, 0, w, h);

      ctx.beginPath();
      ctx.moveTo(0, h);
      const px = pointerXRef.current;

      for (let x = 0; x <= w; x += 18) {
        const baseWave = Math.sin(x * 0.018 - time * 2.2) * 2.2;
        let pointerWobble = 0;
        if (px !== null) {
          const dist = Math.abs(x - px);
          if (dist < 140) {
            pointerWobble =
              Math.sin((1 - dist / 140) * Math.PI) *
              Math.sin(time * 14) *
              (3.5 + wobbleEnergyRef.current * 4);
          }
        }
        ctx.lineTo(x, 6 + baseWave + pointerWobble);
      }

      ctx.lineTo(w, h);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "#3b0711");
      grad.addColorStop(0.5, "#6b1021");
      grad.addColorStop(1, "#3b0711");
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      for (let x = 0; x <= w; x += 18) {
        const baseWave = Math.sin(x * 0.018 - time * 2.2) * 2.2;
        let pointerWobble = 0;
        if (px !== null) {
          const dist = Math.abs(x - px);
          if (dist < 140) {
            pointerWobble =
              Math.sin((1 - dist / 140) * Math.PI) *
              Math.sin(time * 14) *
              (3.5 + wobbleEnergyRef.current * 4);
          }
        }
        if (x === 0) ctx.moveTo(x, 6 + baseWave + pointerWobble);
        else ctx.lineTo(x, 6 + baseWave + pointerWobble);
      }
      ctx.strokeStyle = "rgba(236, 211, 150, 0.75)";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [isPhone]);

  return (
    <aside
      className={`house-ribbon ${isPhone ? "is-phone" : ""}`}
      aria-label={ribbonData.ariaLabel}
      onPointerMove={(e) => {
        pointerXRef.current = e.clientX;
        wobbleEnergyRef.current = 1;
      }}
      onPointerLeave={() => {
        pointerXRef.current = null;
      }}
    >
      {!isPhone && (
        <canvas ref={canvasRef} className="house-ribbon-canvas" aria-hidden="true" />
      )}

      <div className="house-ribbon-track">
        <div className="house-ribbon-group">
          {ribbonData.segments.map((seg) => (
            <span key={`a-${seg.tag}`} className="house-ribbon-item">
              <span className="house-ribbon-diamond" aria-hidden="true">◆</span>
              <strong className="house-ribbon-tag">{seg.tag}</strong>
              <span className="house-ribbon-text">{seg.text}</span>
            </span>
          ))}
        </div>

        <div className="house-ribbon-group" aria-hidden="true">
          {ribbonData.segments.map((seg) => (
            <span key={`b-${seg.tag}`} className="house-ribbon-item">
              <span className="house-ribbon-diamond">◆</span>
              <strong className="house-ribbon-tag">{seg.tag}</strong>
              <span className="house-ribbon-text">{seg.text}</span>
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
