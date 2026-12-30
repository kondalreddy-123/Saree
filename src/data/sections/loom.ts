import type { ClothItem, ClothSectionData } from "../house";

export interface LoomSilkItem extends ClothItem {
  hex: string;
  accentHex: string;
  pattern: "checks" | "butti" | "stripes" | "zari";
}

export interface LoomCopy {
  eyebrow: string;
  headingLead: string;
  headingShine: string;
  subtitle: string;
  slotLabels: [string, string, string];
  waitingLabel: string;
  clearSlotLabel: string;
  pickPrompts: [string, string, string, string];
  moreToWeaveSuffix: string;
  readyNote: string;
  addAllThreeLabel: string;
  addedAllThreeLabel: string;
  weaveAnotherLabel: string;
  currencySymbol: string;
}

export const loomCopy: LoomCopy = {
  eyebrow: "— Weave your own",
  headingLead: "Three silks,",
  headingShine: "one weave.",
  subtitle:
    "Move across the loom to throw the shuttle. Choose any three silks and take them home at 10% off.",
  slotLabels: ["Border", "Body", "Pallu"],
  waitingLabel: "Waiting for a silk",
  clearSlotLabel: "Remove silk",
  pickPrompts: [
    "First, pick a silk for the border",
    "Now a silk for the body",
    "Now a silk for the pallu",
    "Your woven saree is ready",
  ],
  moreToWeaveSuffix: "more to weave",
  readyNote: "Three silks, 10% off",
  addAllThreeLabel: "Add all three to bag",
  addedAllThreeLabel: "All three in bag",
  weaveAnotherLabel: "Weave another",
  currencySymbol: "₹",
};

export const loomSilks: LoomSilkItem[] = [
  {
    id: "loom-rani-checks",
    name: "Koorai Rani Checks",
    price: 16800,
    picture: "/images/rose-banarasi.jpg",
    colour: "Rani & Gold",
    kind: "Koorai Silk",
    hex: "#9b1b42",
    accentHex: "#e6c373",
    pattern: "checks",
  },
  {
    id: "loom-indigo-korvai",
    name: "Neelam Korvai",
    price: 18400,
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Royal Indigo",
    kind: "Korvai Silk",
    hex: "#192d7a",
    accentHex: "#e4c580",
    pattern: "zari",
  },
  {
    id: "loom-ivory-butti",
    name: "Chandni Ivory",
    price: 15600,
    picture: "/images/ivory-organza.jpg",
    colour: "Warm Ivory",
    kind: "Tissue Silk",
    hex: "#ebe2cf",
    accentHex: "#c9a45c",
    pattern: "butti",
  },
  {
    id: "loom-madras-checks",
    name: "Koorai Madras Checks",
    price: 18500,
    picture: "/images/mustard-cotton.jpg",
    colour: "Terracotta & Teal",
    kind: "Pitloom Silk",
    hex: "#2d5f63",
    accentHex: "#d97b29",
    pattern: "checks",
  },
  {
    id: "loom-magenta-shot",
    name: "Magenta Shot Silk",
    price: 19200,
    picture: "/images/rose-banarasi.jpg",
    colour: "Magenta Violet",
    kind: "Shot Silk",
    hex: "#9e1469",
    accentHex: "#f0d38c",
    pattern: "stripes",
  },
  {
    id: "loom-antique-gold",
    name: "Antique Gold Tissue",
    price: 21500,
    picture: "/images/mustard-cotton.jpg",
    colour: "Old Gold",
    kind: "Zari Tissue",
    hex: "#b88f3a",
    accentHex: "#f6e5b3",
    pattern: "zari",
  },
  {
    id: "loom-kumkum-temple",
    name: "Kumkum Temple Red",
    price: 20400,
    picture: "/images/crimson-banarasi.jpg",
    colour: "Kumkum Red",
    kind: "Bridal Silk",
    hex: "#8c1628",
    accentHex: "#edd08b",
    pattern: "butti",
  },
  {
    id: "loom-peacock-slate",
    name: "Mayil Peacock",
    price: 17900,
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Peacock Slate",
    kind: "Handloom Silk",
    hex: "#164d57",
    accentHex: "#d9b466",
    pattern: "stripes",
  },
  {
    id: "loom-rose-madras",
    name: "Rosewood Check",
    price: 16200,
    picture: "/images/new-arrivals-banner.jpg",
    colour: "Rose & Ivory",
    kind: "Checked Silk",
    hex: "#a62b4d",
    accentHex: "#f2e7d5",
    pattern: "checks",
  },
];

export const loomSection: ClothSectionData = {
  id: "loom",
  index: "10 · The Loom",
  navLabel: "The Loom",
  headingLead: loomCopy.headingLead,
  headingShine: loomCopy.headingShine,
  subtitle: loomCopy.subtitle,
  ctaLabel: loomCopy.addAllThreeLabel,
  ctaHref: "#footer",
  ctaIcon: "plus",
  surface: "white",
  items: loomSilks,
};
