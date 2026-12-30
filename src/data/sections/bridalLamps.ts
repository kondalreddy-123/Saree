import type { ClothItem, ClothSectionData } from "../house";

export interface BridalLampItem extends ClothItem {
  lampLabel: string;
  subline: string;
}

export interface BridalLampsCopy {
  eyebrow: string;
  headingLead: string;
  headingShine: string;
  subtitle: string;
  unlitPrompt: string;
  ofTotalSuffix: string;
  addToBagLabel: string;
  addedToBagLabel: string;
  wishlistLabel: string;
  currencySymbol: string;
}

export const bridalLampsCopy: BridalLampsCopy = {
  eyebrow: "— For the muhurtham, and every vow after",
  headingLead: "The Bridal",
  headingShine: "Collection.",
  subtitle: "Carry the flame. Touch a lamp and its bride steps into the light.",
  unlitPrompt: "Touch or focus any brass lamp to light the corridor.",
  ofTotalSuffix: "lamps lit",
  addToBagLabel: "Add to bag",
  addedToBagLabel: "Added to bag",
  wishlistLabel: "Save bridal saree to wishlist",
  currencySymbol: "₹",
};

export const bridalLamps: BridalLampItem[] = [
  {
    id: "bridal-arakku",
    lampLabel: "Light lamp 1: Arakku Nischayam Silk",
    name: "Arakku Nischayam Silk",
    price: 38700,
    picture: "/images/crimson-banarasi.jpg",
    colour: "Deep Arakku",
    kind: "Kanchipuram",
    subline: "Kanchipuram · Temple border",
  },
  {
    id: "bridal-muhurtham",
    lampLabel: "Light lamp 2: Muhurtham Kumkum",
    name: "Muhurtham Kumkum",
    price: 48500,
    picture: "/images/new-arrivals-banner.jpg",
    colour: "Kumkum Red",
    kind: "Bridal Kanchipuram",
    subline: "Pure zari · Korvai weave",
  },
  {
    id: "bridal-rosewood",
    lampLabel: "Light lamp 3: Sindoor Banarasi",
    name: "Sindoor Banarasi",
    price: 42900,
    picture: "/images/rose-banarasi.jpg",
    colour: "Rose Crimson",
    kind: "Banarasi Katan",
    subline: "Kadhua floral · Gold border",
  },
  {
    id: "bridal-marigold",
    lampLabel: "Light lamp 4: Haldi Marigold Silk",
    name: "Haldi Marigold Silk",
    price: 31400,
    picture: "/images/mustard-cotton.jpg",
    colour: "Old Gold",
    kind: "Tissue Silk",
    subline: "Pitloom · Tested zari",
  },
  {
    id: "bridal-chandni",
    lampLabel: "Light lamp 5: Chandni Ivory Tissue",
    name: "Chandni Ivory Tissue",
    price: 34600,
    picture: "/images/ivory-organza.jpg",
    colour: "Warm Ivory",
    kind: "Organza Silk",
    subline: "Silver-gold · Reception drape",
  },
  {
    id: "bridal-neelam",
    lampLabel: "Light lamp 6: Sangeet Indigo Zari",
    name: "Sangeet Indigo Zari",
    price: 36800,
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Midnight Indigo",
    kind: "Kanchipuram",
    subline: "Twilight silk · Peacock pallu",
  },
  {
    id: "bridal-kanchi-gold",
    lampLabel: "Light lamp 7: Kanchipuram Heirloom",
    name: "Kanchipuram Heirloom",
    price: 54000,
    picture: "/images/crimson-banarasi.jpg",
    colour: "Temple Gold",
    kind: "Heirloom Bridal",
    subline: "Pure mulberry · Gold zari",
  },
];

export const bridalLampsSection: ClothSectionData = {
  id: "bridal-lamps",
  index: "09 · Bridal",
  navLabel: "Bridal",
  headingLead: bridalLampsCopy.headingLead,
  headingShine: bridalLampsCopy.headingShine,
  subtitle: bridalLampsCopy.subtitle,
  ctaLabel: bridalLampsCopy.addToBagLabel,
  ctaHref: "#loom",
  ctaIcon: "plus",
  surface: "bridal",
  items: bridalLamps,
};
