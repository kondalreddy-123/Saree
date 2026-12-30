import type { ClothItem, ClothSectionData } from "../house";

export type SareeKindFilter =
  | "All"
  | "Kanchipuram"
  | "Banarasi & Paithani"
  | "Bridal"
  | "Soft Silk"
  | "Georgette"
  | "Cotton";

export type SareeColourFilter =
  | "All"
  | "Kumkum Red"
  | "Old Gold"
  | "Peacock"
  | "Ivory"
  | "Violet"
  | "Midnight Blue";

export type SareePriceFilter =
  | "All"
  | "Under ₹20,000"
  | "₹20,000 – ₹35,000"
  | "Above ₹35,000";

export interface WheelSareeItem extends ClothItem {
  kind: Exclude<SareeKindFilter, "All">;
  colourGroup: Exclude<SareeColourFilter, "All">;
  cardGradient: string;
  baseBg: string;
}

export interface AllSareesCopy {
  eyebrow: string;
  headingLead: string;
  headingShine: string;
  prevLabel: string;
  nextLabel: string;
  colourLabel: string;
  priceLabel: string;
  addToBagLabel: string;
  addedToBagLabel: string;
  wishlistLabel: string;
  currencySymbol: string;
  wheelAriaLabel: string;
}

export const allSareesCopy: AllSareesCopy = {
  eyebrow: "— All sarees",
  headingLead: "Find your",
  headingShine: "forever saree.",
  prevLabel: "Previous saree",
  nextLabel: "Next saree",
  colourLabel: "Colour",
  priceLabel: "Price",
  addToBagLabel: "Add saree to bag",
  addedToBagLabel: "Saree in bag",
  wishlistLabel: "Save saree to wishlist",
  currencySymbol: "₹",
  wheelAriaLabel: "Saree collection wheel",
};

export const KIND_FILTERS: SareeKindFilter[] = [
  "All",
  "Kanchipuram",
  "Banarasi & Paithani",
  "Bridal",
  "Soft Silk",
  "Georgette",
  "Cotton",
];

export const COLOUR_FILTERS: SareeColourFilter[] = [
  "All",
  "Kumkum Red",
  "Old Gold",
  "Peacock",
  "Ivory",
  "Violet",
  "Midnight Blue",
];

export const PRICE_FILTERS: SareePriceFilter[] = [
  "All",
  "Under ₹20,000",
  "₹20,000 – ₹35,000",
  "Above ₹35,000",
];

export function matchesPriceFilter(price: number, filter: SareePriceFilter): boolean {
  if (filter === "All") return true;
  if (filter === "Under ₹20,000") return price < 20000;
  if (filter === "₹20,000 – ₹35,000") return price >= 20000 && price <= 35000;
  return price > 35000;
}

export const wheelSarees: WheelSareeItem[] = [
  {
    id: "wheel-sandhanam",
    name: "Sandhanam Organza",
    price: 15900,
    picture: "/images/ivory-organza.jpg",
    colour: "Warm Ivory",
    colourGroup: "Ivory",
    kind: "Soft Silk",
    cardGradient: "linear-gradient(155deg, #8b5cf6 0%, #5b21b6 100%)",
    baseBg: "#4c1d95",
  },
  {
    id: "wheel-maalai",
    name: "Maalai Marigold Silk",
    price: 18900,
    picture: "/images/mustard-cotton.jpg",
    colour: "Marigold Gold",
    colourGroup: "Old Gold",
    kind: "Cotton",
    cardGradient: "linear-gradient(155deg, #2dd4bf 0%, #0f766e 100%)",
    baseBg: "#7a1b2d",
  },
  {
    id: "wheel-arakku",
    name: "Arakku Temple Silk",
    price: 28400,
    picture: "/images/crimson-banarasi.jpg",
    colour: "Kumkum Red",
    colourGroup: "Kumkum Red",
    kind: "Kanchipuram",
    cardGradient: "linear-gradient(155deg, #facc15 0%, #ca8a04 100%)",
    baseBg: "#8c1628",
  },
  {
    id: "wheel-kaavi",
    name: "Kaavi Bridal Kanjivaram",
    price: 44200,
    picture: "/images/new-arrivals-banner.jpg",
    colour: "Bridal Kumkum",
    colourGroup: "Kumkum Red",
    kind: "Bridal",
    cardGradient: "linear-gradient(155deg, #3b82f6 0%, #1d4ed8 100%)",
    baseBg: "#1e3a8a",
  },
  {
    id: "wheel-wine",
    name: "Wine Georgette Flight",
    price: 24800,
    picture: "/images/rose-banarasi.jpg",
    colour: "Violet Magenta",
    colourGroup: "Violet",
    kind: "Georgette",
    cardGradient: "linear-gradient(155deg, #ec4899 0%, #9d174d 100%)",
    baseBg: "#6b1140",
  },
  {
    id: "wheel-neelam",
    name: "Neelam Midnight Zari",
    price: 31800,
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Midnight Blue",
    colourGroup: "Midnight Blue",
    kind: "Banarasi & Paithani",
    cardGradient: "linear-gradient(155deg, #f59e0b 0%, #b45309 100%)",
    baseBg: "#1e293b",
  },
  {
    id: "wheel-mayil",
    name: "Mayil Peacock Korvai",
    price: 38500,
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Peacock Teal",
    colourGroup: "Peacock",
    kind: "Kanchipuram",
    cardGradient: "linear-gradient(155deg, #e11d48 0%, #881337 100%)",
    baseBg: "#0f4c5c",
  },
  {
    id: "wheel-paithani",
    name: "Paithani Rose Brocade",
    price: 41600,
    picture: "/images/rose-banarasi.jpg",
    colour: "Rose Violet",
    colourGroup: "Violet",
    kind: "Banarasi & Paithani",
    cardGradient: "linear-gradient(155deg, #10b981 0%, #047857 100%)",
    baseBg: "#581c4f",
  },
];

export const allSareesSection: ClothSectionData = {
  id: "all-sarees",
  index: "06 · All Sarees",
  navLabel: "All Sarees",
  headingLead: allSareesCopy.headingLead,
  headingShine: allSareesCopy.headingShine,
  subtitle: allSareesCopy.eyebrow,
  ctaLabel: allSareesCopy.addToBagLabel,
  ctaHref: "#clothes-rail",
  ctaIcon: "plus",
  surface: "white",
  items: wheelSarees,
};
