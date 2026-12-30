export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "91XXXXXXXXXX";
export const CURRENCY = "INR";

export function formatAruviPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: CURRENCY,
    maximumFractionDigits: 0,
  }).format(price);
}

export interface WhatsAppProductInput {
  id: string;
  name: string;
  productCode: string;
  price?: number;
  imageRef?: string;
  isDesignOnly?: boolean;
}

export function whatsappLink(product: WhatsAppProductInput): string {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const linkUrl = product.imageRef
    ? product.imageRef.startsWith("http")
      ? product.imageRef
      : `${origin}${product.imageRef}`
    : `${origin}/product/${product.id}`;

  const lines = [
    product.isDesignOnly
      ? "Hello! I would like to enquire about this saree design."
      : "Hello! I am interested in this saree.",
    "",
    product.isDesignOnly
      ? `Design Reference: ${product.name}`
      : `Product: ${product.name}`,
    `Product Code: ${product.productCode}`,
  ];

  if (typeof product.price === "number" && product.price > 0) {
    lines.push(`Price: ${formatAruviPrice(product.price)}`);
  }

  lines.push(
    product.isDesignOnly ? `Image Link: ${linkUrl}` : `Product Link: ${linkUrl}`,
    "",
    "Please share more details and availability."
  );

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function whatsappGeneralLink(
  text = "Hello! I would like to enquire about the saree collection."
): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
