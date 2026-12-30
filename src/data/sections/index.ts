import type { ClothSectionData } from "../house";
import { openingSection } from "./opening";
import { hangingSilkSection } from "./hangingSilk";
import { sixArchesSection } from "./sixArches";
import { tryALookSection } from "./tryALook";
import { endlessSareeSection } from "./endlessSaree";
import { allSareesSection } from "./allSarees";
import { clothesRailSection } from "./clothesRail";
import { filmsSection } from "./films";
import { bridalLampsSection } from "./bridalLamps";
import { loomSection } from "./loom";
import { footerSection } from "./footer";

export const HOUSE_SECTIONS: ClothSectionData[] = [
  openingSection,
  hangingSilkSection,
  sixArchesSection,
  tryALookSection,
  endlessSareeSection,
  allSareesSection,
  clothesRailSection,
  filmsSection,
  bridalLampsSection,
  loomSection,
  footerSection,
];
