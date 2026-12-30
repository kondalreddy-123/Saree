import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { footerColumns, footerCopy } from "../../data/sections/footer";
import { sceneDirector } from "../../lib/clothScene/sceneDirector";
import {
  createSilkProgram,
  disposeSilkProgram,
  drawSilkFrame,
  HOUSE_LAMP,
  type SilkPalette,
  type SilkProgramState,
} from "../../lib/clothScene/silkRecipe";

interface ClothFooterSectionProps {
  id: string;
  isDraped: boolean;
}

export default function ClothFooterSection({ id, isDraped }: ClothFooterSectionProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const programRef = useRef<SilkProgramState | null>(null);

  const palette = useMemo<SilkPalette>(
    () => ({
      warp: [0.58, 0.08, 0.16],
      weft: [0.22, 0.04, 0.1],
      gold: [0.86, 0.7, 0.38],
      opacity: 1.0,
      lightMode: 0,
    }),
    []
  );

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    let activeGl: WebGLRenderingContext | null = null;

    const unregister = sceneDirector.register({
      id,
      element: host,
      canvas,
      contextType: "webgl",
      prepare: () => {
        const img = new Image();
        img.src = footerCopy.fallbackPicture;
      },
      draw: (frame) => {
        if (!frame.gl) throw new Error("WebGL context unavailable");
        activeGl = frame.gl;
        if (!programRef.current) programRef.current = createSilkProgram(frame.gl);
        void HOUSE_LAMP;
        drawSilkFrame(frame.gl, programRef.current, frame, palette);
      },
      onError: () => setSceneFailed(true),
    });

    return () => {
      unregister();
      if (activeGl && programRef.current) {
        disposeSilkProgram(activeGl, programRef.current);
        programRef.current = null;
      }
    };
  }, [id, palette]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id={id}
      data-cloth-section
      aria-label={footerCopy.houseName}
      className={`cloth-section cloth-section--bridal cloth-footer-section ${
        isDraped ? "is-draped" : ""
      }`}
    >
      <div ref={hostRef} data-scene-id={id} className="cloth-scene-layer" aria-hidden="true">
        {sceneFailed ? (
          <img
            src={footerCopy.fallbackPicture}
            alt={footerCopy.houseName}
            className="cloth-scene-fallback is-primary"
          />
        ) : (
          <canvas ref={canvasRef} className="cloth-scene-canvas" />
        )}
      </div>

      <div className="cloth-footer-shell">
        <div className="cloth-footer-wordmark" aria-label={footerCopy.houseName}>
          <svg
            viewBox="0 0 1000 230"
            className="cloth-footer-svg"
            role="img"
            aria-label={footerCopy.houseName}
          >
            <defs>
              <linearGradient id="footerGoldThread" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f6e4ae" />
                <stop offset="50%" stopColor="#d9b25f" />
                <stop offset="100%" stopColor="#b08434" />
              </linearGradient>
            </defs>
            <text x="500" y="182" textAnchor="middle" className="cloth-footer-stitch-text">
              {footerCopy.houseName}
            </text>
            <text x="500" y="182" textAnchor="middle" className="cloth-footer-fill-text">
              {footerCopy.houseName}
            </text>
          </svg>
        </div>

        <div className="cloth-footer-lower">
          <div className="cloth-footer-news">
            <h2 className="cloth-footer-tagline">
              <span>{footerCopy.taglineLine1}</span>
              <span>{footerCopy.taglineLine2}</span>
            </h2>
            <p className="cloth-footer-brand-desc">{footerCopy.brandDescription}</p>

            {subscribed ? (
              <p className="cloth-footer-confirm" role="status">
                {footerCopy.subscribedMessage}
              </p>
            ) : (
              <form className="cloth-footer-form" onSubmit={handleSubmit}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={footerCopy.emailPlaceholder}
                  aria-label={footerCopy.emailLabel}
                  className="cloth-footer-input"
                />
                <button type="submit" className="cloth-footer-submit">
                  {footerCopy.subscribeLabel}
                </button>
              </form>
            )}
          </div>

          <div className="cloth-footer-cols">
            {footerColumns.map((col) => (
              <div key={col.heading} className="cloth-footer-col">
                <h3 className="cloth-footer-col-title">{col.heading}</h3>
                <ul className="cloth-footer-col-list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cloth-footer-link"
                        >
                          {link.label}
                        </a>
                      ) : link.href.startsWith("/") ? (
                        <Link to={link.href} className="cloth-footer-link">
                          {link.label}
                        </Link>
                      ) : (
                        <a href={link.href} className="cloth-footer-link">
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="cloth-footer-bottom-meta">
          <div className="cloth-footer-legal-links">
            {footerCopy.legalLinks.map((item) => (
              <Link key={item.label} to={item.href} className="cloth-footer-legal-link">
                {item.label}
              </Link>
            ))}
          </div>
          <p className="cloth-footer-smallprint">{footerCopy.smallPrint}</p>
        </div>
      </div>

      <div className="cloth-footer-temple-border" aria-hidden="true" />
    </footer>
  );
}
