import { whatsappLink, type WhatsAppProductInput } from "../../lib/whatsapp";

interface WhatsAppButtonProps {
  product: WhatsAppProductInput;
  label?: string;
  variant?: "default" | "compact";
  className?: string;
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.45 1.34-2.01 1.43-.52.08-1.18.12-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.41-5.21-4.61-.15-.2-1.24-1.65-1.24-3.15 0-1.5.78-2.24 1.06-2.55.28-.3.61-.38.81-.38.2 0 .41.01.58.02.19.01.44-.07.69.53.25.61.87 2.12.94 2.28.08.15.13.34.03.54-.1.2-.15.33-.3.51-.15.18-.32.4-.46.53-.15.15-.31.32-.13.63.18.3.79 1.31 1.7 2.12 1.17 1.04 2.15 1.36 2.46 1.52.31.15.49.13.67-.08.18-.2.77-.9.98-1.21.2-.3.41-.25.69-.15.28.1 1.79.84 2.1 1 .3.15.51.23.58.35.08.13.08.73-.17 1.43z" />
    </svg>
  );
}

export default function WhatsAppButton({
  product,
  label = "Enquire on WhatsApp",
  variant = "default",
  className = "",
}: WhatsAppButtonProps) {
  const variantClass = variant === "compact" ? "aruvi-wa-btn--compact" : "";

  return (
    <a
      className={`aruvi-wa-btn ${variantClass} ${className}`.trim()}
      href={whatsappLink(product)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enquire about ${product.name} (${product.productCode}) on WhatsApp`}
    >
      <WhatsAppIcon size={variant === "compact" ? 16 : 18} />
      <span>{label}</span>
    </a>
  );
}
