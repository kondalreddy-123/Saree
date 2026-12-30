export const HOUSE_NAME = "ARUVI";

export const HOUSE_ESTD_LABEL = "ESTD";
export const HOUSE_ESTD_YEAR = 1952;

export const HOUSE_TAGLINE = `${HOUSE_NAME} — Heritage Silk Saree House`;

export interface ClothItem {
  id: string;
  name: string;
  price: number;
  picture: string;
  colour: string;
  kind: string;
}

export interface ClothSectionData {
  id: string;
  index: string;
  navLabel?: string;
  headingLead: string;
  headingShine: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaIcon?: "arrow" | "plus";
  surface: "white" | "ivory" | "plum" | "dark" | "bridal";
  isFooter?: boolean;
  items: ClothItem[];
}
