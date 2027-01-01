import { useEffect, useState } from "react";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

interface DesignPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  title: string;
  code: string;
  id: string;
  price?: number;
  isDesignOnly?: boolean;
}

export default function DesignPreviewModal({
  isOpen,
  onClose,
  imageSrc,
  title,
  code,
  id,
  price,
  isDesignOnly = false,
}: DesignPreviewModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setZoomed(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="aruvi-preview-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className="aruvi-preview-dialog" onClick={(e) => e.stopPropagation()}>
        <header className="aruvi-preview-header">
          <div>
            <p className="aruvi-preview-code">{code}</p>
            <h2 className="aruvi-preview-title">{title}</h2>
          </div>
          <div className="aruvi-preview-controls">
            <button
              type="button"
              className="aruvi-preview-icon-btn"
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              onClick={() => setZoomed((z) => !z)}
            >
              {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
            </button>
            <button
              type="button"
              className="aruvi-preview-icon-btn"
              aria-label="Close preview"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </header>

        <div
          className={`aruvi-preview-canvas ${zoomed ? "is-zoomed" : ""}`}
          onClick={() => setZoomed((z) => !z)}
        >
          <img
            src={imageSrc}
            alt={title}
            className="aruvi-preview-img"
            style={{ transform: zoomed ? "scale(1.9)" : "scale(1)" }}
          />
        </div>

        <footer className="aruvi-preview-footer">
          <WhatsAppButton
            product={{
              id,
              name: title,
              productCode: code,
              price,
              imageRef: imageSrc,
              isDesignOnly,
            }}
            label={isDesignOnly ? "Enquire About This Design" : "Enquire on WhatsApp"}
            variant="compact"
          />
        </footer>
      </div>
    </div>
  );
}
