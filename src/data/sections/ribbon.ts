import { HOUSE_ESTD_YEAR, HOUSE_NAME } from "../house";

export interface RibbonSegment {
  tag: string;
  text: string;
}

export interface RibbonData {
  ariaLabel: string;
  segments: RibbonSegment[];
}

export const ribbonData: RibbonData = {
  ariaLabel: `${HOUSE_NAME} house highlights`,
  segments: [
    {
      tag: HOUSE_NAME,
      text: `Handwoven in Kanchipuram since ${HOUSE_ESTD_YEAR}`,
    },
    {
      tag: "TRY THE LOOK",
      text: "Eight Kanjivaram looks, styled head to toe",
    },
    {
      tag: "ALL SAREES",
      text: "Every drape in one endless row",
    },
    {
      tag: "PURE ZARI",
      text: "Silver-core zari woven into every temple border",
    },
    {
      tag: "THE RACK",
      text: "Browse the full rail of silks",
    },
    {
      tag: "THE MUSE REELS",
      text: "Drapes filmed the way they are lived in",
    },
    {
      tag: "BRIDAL",
      text: "Heirloom bridal silks for the day that matters",
    },
    {
      tag: "THE LOOMS",
      text: "Three silks, woven together one shuttle at a time",
    },
  ],
};
