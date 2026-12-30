import { HOUSE_ESTD_YEAR, HOUSE_NAME, type ClothItem, type ClothSectionData } from "../house";

export interface ArchItem extends ClothItem {
  moodLine: string;
  targetHref: string;
  curtainLight: string;
  curtainMid: string;
  curtainDark: string;
}

export interface SixArchesCopy {
  eyebrow: string;
  headingLead: string;
  headingShine: string;
  rightCaption: string;
  stepInsideLabel: string;
}

export const sixArchesCopy: SixArchesCopy = {
  eyebrow: `— The ${HOUSE_NAME} archive, since ${HOUSE_ESTD_YEAR}`,
  headingLead: "Six moods.",
  headingShine: "Timeless drapes.",
  rightCaption: "Six windows, six silks. Draw a curtain aside to see who is wearing it.",
  stepInsideLabel: "Step inside",
};

export const sixArchItems: ArchItem[] = [
  {
    id: "arch-wedding",
    name: "Wedding Edit",
    price: 48500,
    picture: "/images/crimson-banarasi.jpg",
    colour: "Kumkum Red",
    kind: "Bridal Silk",
    moodLine: "Sindoor, temple bells, twilight",
    targetHref: "#bridal-lamps",
    curtainLight: "#b81d33",
    curtainMid: "#8c1628",
    curtainDark: "#4a0914",
  },
  {
    id: "arch-kanchipuram",
    name: "Kanchipuram Icons",
    price: 31200,
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Peacock Teal",
    kind: "Kanchipuram Silk",
    moodLine: "Stone corridors, pure korvai",
    targetHref: "#try-a-look",
    curtainLight: "#168c82",
    curtainMid: "#0e635c",
    curtainDark: "#063632",
  },
  {
    id: "arch-banarasi",
    name: "Banarasi Heirlooms",
    price: 29800,
    picture: "/images/rose-banarasi.jpg",
    colour: "Magenta Violet",
    kind: "Banarasi Silk",
    moodLine: "Ghat mist, kadhua brocade",
    targetHref: "#endless-saree",
    curtainLight: "#9e1c86",
    curtainMid: "#6b115c",
    curtainDark: "#380630",
  },
  {
    id: "arch-festive",
    name: "Festive Radiance",
    price: 24600,
    picture: "/images/mustard-cotton.jpg",
    colour: "Marigold Gold",
    kind: "Festive Silk",
    moodLine: "Marigold, lamplight, laughter",
    targetHref: "#all-sarees",
    curtainLight: "#e38c1c",
    curtainMid: "#b8680c",
    curtainDark: "#693804",
  },
  {
    id: "arch-zari",
    name: "Zari Signatures",
    price: 27900,
    picture: "/images/ivory-organza.jpg",
    colour: "Emerald Zari",
    kind: "Organza Silk",
    moodLine: "Courtyard breeze, silver thread",
    targetHref: "#clothes-rail",
    curtainLight: "#267d39",
    curtainMid: "#185926",
    curtainDark: "#0a3012",
  },
  {
    id: "arch-bridal",
    name: "Bridal Élan",
    price: 36400,
    picture: "/images/new-arrivals-banner.jpg",
    colour: "Rani Crimson",
    kind: "Heritage Silk",
    moodLine: "Handloom reels, quiet grace",
    targetHref: "#films",
    curtainLight: "#c9204a",
    curtainMid: "#941434",
    curtainDark: "#4d0719",
  },
];

export const sixArchesSection: ClothSectionData = {
  id: "six-arches",
  index: "03 · Moods",
  navLabel: "Moods",
  headingLead: sixArchesCopy.headingLead,
  headingShine: sixArchesCopy.headingShine,
  subtitle: sixArchesCopy.rightCaption,
  ctaLabel: sixArchesCopy.stepInsideLabel,
  ctaHref: "#try-a-look",
  ctaIcon: "arrow",
  surface: "white",
  items: sixArchItems,
};
