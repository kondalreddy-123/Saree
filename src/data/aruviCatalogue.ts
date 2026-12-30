import { HOUSE_NAME, type ClothItem } from "./house";
import { hangingSilks } from "./sections/hangingSilk";
import { wheelSarees } from "./sections/allSarees";
import { railGarments } from "./sections/clothesRail";
import { reelFilms } from "./sections/films";
import { bridalLamps } from "./sections/bridalLamps";
import { loomSilks } from "./sections/loom";

export interface AruviProductDetailItem extends ClothItem {
  productCode: string;
  description: string;
  fabric: string;
  designType: string;
  occasion: string;
  careInstructions: string;
  availabilityStatus: string;
  images: string[];
  hasFullDetails: true;
}

export interface AruviDesignOnlyItem {
  id: string;
  name: string;
  productCode: string;
  picture: string;
  images: string[];
  hasFullDetails: false;
}

export type AruviCatalogueEntry = AruviProductDetailItem | AruviDesignOnlyItem;

const RAW_ITEMS: Array<{
  item: ClothItem;
  note?: string;
  occasion?: string;
  extraImages?: string[];
}> = [
  ...hangingSilks.map((item) => ({
    item,
    note: `Handwoven temple silk from ${HOUSE_NAME}, bordered in real zari.`,
    occasion: "Festive & Temple",
  })),
  ...wheelSarees.map((item) => ({
    item,
    note: `${item.name} in ${item.colour}, woven for graceful pleating and enduring sheen.`,
    occasion: item.kind === "Bridal" ? "Bridal" : "Celebration",
  })),
  ...railGarments.map((item) => ({
    item,
    note: item.weaveNote,
    occasion: "Occasion & Heritage",
    extraImages: item.backPicture ? [item.backPicture] : undefined,
  })),
  ...reelFilms.map((item) => ({
    item,
    note: `Filmed at ${item.location}. ${item.name} crafted in pure ${item.kind.toLowerCase()}.`,
    occasion: "Editorial & Ceremonial",
  })),
  ...bridalLamps.map((item) => ({
    item,
    note: `${item.subline}. Ceremonial bridal weave lit for the muhurtham.`,
    occasion: "Bridal & Muhurtham",
  })),
  ...loomSilks.map((item) => ({
    item,
    note: `Handloom weave from the ${HOUSE_NAME} pitlooms in ${item.colour}.`,
    occasion: "Custom Loom",
  })),
];

const seen = new Set<string>();
export const ARUVI_CATALOGUE: AruviProductDetailItem[] = [];

RAW_ITEMS.forEach(({ item, note, occasion, extraImages }) => {
  if (seen.has(item.id)) return;
  seen.add(item.id);
  const codeNum = String(ARUVI_CATALOGUE.length + 101);
  const images = [item.picture, ...(extraImages ?? [])].filter(
    (src, idx, arr) => Boolean(src) && arr.indexOf(src) === idx
  );
  ARUVI_CATALOGUE.push({
    ...item,
    productCode: `ARV-${codeNum}`,
    description:
      note ??
      `${item.name} crafted by ${HOUSE_NAME} in ${item.colour} with pure handloom finishing.`,
    fabric: item.kind,
    designType: item.kind,
    occasion: occasion ?? "Heritage & Festive",
    careInstructions: "Dry clean recommended. Store folded in breathable muslin cloth.",
    availabilityStatus: "Available on enquiry",
    images,
    hasFullDetails: true,
  });
});

// Original design-only archive references (no invented price or specifications)
export const ARUVI_DESIGNS: AruviDesignOnlyItem[] = [
  {
    id: "design-archive-01",
    name: "Archive Design Reference 01",
    productCode: "DSN-001",
    picture: "/images/new-arrivals-banner.jpg",
    images: ["/images/new-arrivals-banner.jpg"],
    hasFullDetails: false,
  },
  {
    id: "design-archive-02",
    name: "Archive Design Reference 02",
    productCode: "DSN-002",
    picture: "/images/ivory-organza.jpg",
    images: ["/images/ivory-organza.jpg"],
    hasFullDetails: false,
  },
];

export const ARUVI_CATEGORIES: string[] = [
  "All",
  ...Array.from(new Set(ARUVI_CATALOGUE.map((p) => p.kind))),
];

export function findAruviProduct(id?: string): AruviProductDetailItem | undefined {
  if (!id) return undefined;
  return ARUVI_CATALOGUE.find(
    (p) => p.id === id || p.productCode.toLowerCase() === id.toLowerCase()
  );
}
