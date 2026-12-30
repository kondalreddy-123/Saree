import { ArrowRight, Plus } from "lucide-react";

interface ClothButtonProps {
  label: string;
  href?: string;
  icon?: "arrow" | "plus";
  variant?: "kumkum" | "light";
  onClick?: () => void;
  className?: string;
}

export default function ClothButton({
  label,
  href,
  icon = "arrow",
  variant = "kumkum",
  onClick,
  className = "",
}: ClothButtonProps) {
  const iconEl =
    icon === "plus" ? (
      <Plus size={13} strokeWidth={2.5} className="cloth-pill-icon cloth-pill-icon--plus" />
    ) : (
      <ArrowRight size={13} strokeWidth={2.5} className="cloth-pill-icon cloth-pill-icon--arrow" />
    );

  const variantClass = variant === "light" ? "cloth-pill-btn--light" : "";
  const classes = `cloth-pill-btn ${variantClass} ${className}`.trim();

  const content = (
    <>
      <span className="cloth-pill-label">{label}</span>
      <span className="cloth-pill-circle" aria-hidden="true">
        {iconEl}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
