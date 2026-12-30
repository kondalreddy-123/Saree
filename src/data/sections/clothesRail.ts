import type { ClothItem, ClothSectionData } from "../house";

export type RailKind =
  | "All pieces"
  | "Silk Sarees"
  | "Half Sarees"
  | "Full-Sleeve Blouses"
  | "Half-Sleeve Blouses"
  | "Checked Sarees"
  | "Zari & Brocade";

export interface RailGarment extends ClothItem {
  kind: Exclude<RailKind, "All pieces">;
  backPicture: string;
  sizes: string[];
  weaveNote: string;
}

export interface ClothesRailCopy {
  eyebrow: string;
  headingLead: string;
  headingShine: string;
  subtitle: string;
  frontLabel: string;
  backLabel: string;
  sizeLabel: string;
  addToBagLabel: string;
  addedToBagLabel: string;
  returnToRailLabel: string;
  wishlistLabel: string;
  prevRailLabel: string;
  nextRailLabel: string;
  currencySymbol: string;
}

export const clothesRailCopy: ClothesRailCopy = {
  eyebrow: "— The Rack",
  headingLead: "Every silk,",
  headingShine: "on the rail.",
  subtitle: "Brush your hand through the silks, or take one off the rail.",
  frontLabel: "Front",
  backLabel: "Back",
  sizeLabel: "Size",
  addToBagLabel: "Add to bag",
  addedToBagLabel: "Added to bag",
  returnToRailLabel: "Return to rail",
  wishlistLabel: "Save to wishlist",
  prevRailLabel: "Scroll rail left",
  nextRailLabel: "Scroll rail right",
  currencySymbol: "₹",
};

export const RAIL_KINDS: RailKind[] = [
  "All pieces",
  "Silk Sarees",
  "Half Sarees",
  "Full-Sleeve Blouses",
  "Half-Sleeve Blouses",
  "Checked Sarees",
  "Zari & Brocade",
];

export const railGarments: RailGarment[] = [
  {
    id: "rail-check-magenta",
    name: "Kanchipuram Check Silk",
    price: 26800,
    picture: "/images/rose-banarasi.jpg",
    backPicture: "/images/crimson-banarasi.jpg",
    colour: "Magenta & Gold",
    kind: "Checked Sarees",
    sizes: ["5.5m + 0.8m", "6.2m + 0.9m"],
    weaveNote: "Handwoven check body with temple zari border.",
  },
  {
    id: "rail-indigo-zari",
    name: "Royal Indigo Korvai",
    price: 31400,
    picture: "/images/midnight-blue-saree.jpg",
    backPicture: "/images/ivory-organza.jpg",
    colour: "Indigo & Gold",
    kind: "Silk Sarees",
    sizes: ["5.5m + 0.8m", "6.2m + 0.9m"],
    weaveNote: "Deep midnight korvai silk with gold paisley border.",
  },
  {
    id: "rail-ivory-butti",
    name: "Ivory Gold Butti",
    price: 23500,
    picture: "/images/ivory-organza.jpg",
    backPicture: "/images/mustard-cotton.jpg",
    colour: "Warm Ivory",
    kind: "Silk Sarees",
    sizes: ["5.5m + 0.8m", "6.2m + 0.9m"],
    weaveNote: "Airy ivory silk scattered with tiny gold buttis.",
  },
  {
    id: "rail-earth-check",
    name: "Earthy Madras Check",
    price: 18900,
    picture: "/images/mustard-cotton.jpg",
    backPicture: "/images/new-arrivals-banner.jpg",
    colour: "Rust & Teal",
    kind: "Checked Sarees",
    sizes: ["5.5m + 0.8m"],
    weaveNote: "Crisp pitloom checks with antique gold selvedge.",
  },
  {
    id: "rail-kumkum-half",
    name: "Kumkum Langa Voni",
    price: 22400,
    picture: "/images/crimson-banarasi.jpg",
    backPicture: "/images/rose-banarasi.jpg",
    colour: "Kumkum Red",
    kind: "Half Sarees",
    sizes: ["S", "M", "L", "Custom"],
    weaveNote: "Three-piece silk half saree with zari border.",
  },
  {
    id: "rail-antique-brocade",
    name: "Antique Gold Jangla",
    price: 36800,
    picture: "/images/mustard-cotton.jpg",
    backPicture: "/images/crimson-banarasi.jpg",
    colour: "Old Gold",
    kind: "Zari & Brocade",
    sizes: ["5.5m + 0.8m", "6.2m + 0.9m"],
    weaveNote: "All-over kadhua gold brocade on pure mulberry silk.",
  },
  {
    id: "rail-full-blouse",
    name: "Velvet Zari Full-Sleeve",
    price: 4900,
    picture: "/images/crimson-banarasi.jpg",
    backPicture: "/images/new-arrivals-banner.jpg",
    colour: "Kumkum Red",
    kind: "Full-Sleeve Blouses",
    sizes: ["34", "36", "38", "40"],
    weaveNote: "Tailored silk-velvet blouse with temple sleeve cuff.",
  },
  {
    id: "rail-half-blouse",
    name: "Rosewood Half-Sleeve",
    price: 3900,
    picture: "/images/rose-banarasi.jpg",
    backPicture: "/images/midnight-blue-saree.jpg",
    colour: "Rosewood",
    kind: "Half-Sleeve Blouses",
    sizes: ["34", "36", "38", "40"],
    weaveNote: "Structured raw silk blouse with hand-worked neckline.",
  },
  {
    id: "rail-bridal-brocade",
    name: "Courtyard Zari Tissue",
    price: 34200,
    picture: "/images/new-arrivals-banner.jpg",
    backPicture: "/images/ivory-organza.jpg",
    colour: "Ruby & Gold",
    kind: "Zari & Brocade",
    sizes: ["5.5m + 0.8m", "6.2m + 0.9m"],
    weaveNote: "Luminous tissue silk woven with silver-core gold zari.",
  },
];

export const clothesRailSection: ClothSectionData = {
  id: "clothes-rail",
  index: "07 · The Rack",
  navLabel: "The Rack",
  headingLead: clothesRailCopy.headingLead,
  headingShine: clothesRailCopy.headingShine,
  subtitle: clothesRailCopy.subtitle,
  ctaLabel: clothesRailCopy.addToBagLabel,
  ctaHref: "#films",
  ctaIcon: "plus",
  surface: "white",
  items: railGarments,
};
