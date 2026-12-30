import {
  HOUSE_ESTD_LABEL,
  HOUSE_ESTD_YEAR,
  HOUSE_NAME,
  type ClothSectionData,
} from "../house";

export interface OpeningConfig {
  houseName: string;
  estdLabel: string;
  estdYear: number;
  skipLabel: string;
  ariaLabel: string;
}

export const openingConfig: OpeningConfig = {
  houseName: HOUSE_NAME,
  estdLabel: HOUSE_ESTD_LABEL,
  estdYear: HOUSE_ESTD_YEAR,
  skipLabel: "Skip",
  ariaLabel: `${HOUSE_NAME} opening sequence`,
};

export const openingSection: ClothSectionData = {
  id: "opening",
  index: `01 · ${HOUSE_NAME}`,
  headingLead: "House of",
  headingShine: HOUSE_NAME,
  subtitle: `${HOUSE_NAME} heritage silk sarees, woven to move like cloth.`,
  ctaLabel: "Enter the House",
  ctaHref: "#hanging-silk",
  ctaIcon: "arrow",
  surface: "white",
  items: [
    {
      id: "opening-crimson",
      name: `${HOUSE_NAME} Crimson Kanchipuram`,
      price: 28500,
      picture: "/images/crimson-banarasi.jpg",
      colour: "Kumkum Red",
      kind: "Pure Silk",
    },
  ],
};
