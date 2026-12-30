import { HOUSE_NAME, type ClothItem, type ClothSectionData } from "../house";

export interface EndlessPanel extends ClothItem {
  note: string;
}

export interface EndlessSareeCopy {
  eyebrow: string;
  headingLead: string;
  headingShine: string;
  prevLabel: string;
  nextLabel: string;
  ofTotalSeparator: string;
  addToBagLabel: string;
  addedToBagLabel: string;
  wishlistLabel: string;
  currencySymbol: string;
}

export const endlessSareeCopy: EndlessSareeCopy = {
  eyebrow: "— The Muse",
  headingLead: "One endless",
  headingShine: "saree.",
  prevLabel: "Previous woven panel",
  nextLabel: "Next woven panel",
  ofTotalSeparator: "of",
  addToBagLabel: "Add to bag",
  addedToBagLabel: "Added to bag",
  wishlistLabel: "Save to wishlist",
  currencySymbol: "₹",
};

export const endlessPanels: EndlessPanel[] = [
  {
    id: "muse-wine-georgette",
    name: "Wine Georgette Flight",
    price: 34800,
    picture: "/images/rose-banarasi.jpg",
    colour: "Wine Crimson",
    kind: "Georgette silk",
    note: "Plain wine drape, pallu caught mid-swirl.",
  },
  {
    id: "muse-temple-gold",
    name: "Saffron Temple Gold",
    price: 39200,
    picture: "/images/mustard-cotton.jpg",
    colour: "Old Gold",
    kind: "Kanchipuram silk",
    note: "Bridal turmeric silk with antique temple zari.",
  },
  {
    id: "muse-kumkum-flame",
    name: "Kumkum Flame Zari",
    price: 36500,
    picture: "/images/crimson-banarasi.jpg",
    colour: "Kumkum Red",
    kind: "Banarasi silk",
    note: "Pure sindoor red woven with kadhua florals.",
  },
  {
    id: "muse-midnight-korvai",
    name: "Midnight Korvai Border",
    price: 31800,
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Midnight Blue",
    kind: "Kanchipuram silk",
    note: "Deep indigo body joined to a gold temple border.",
  },
  {
    id: "muse-ivory-whisper",
    name: "Ivory Chandni Tissue",
    price: 27400,
    picture: "/images/ivory-organza.jpg",
    colour: "Warm Ivory",
    kind: "Organza silk",
    note: "Moonlit ivory tissue with silver-gold zari.",
  },
  {
    id: "muse-courtyard-heirloom",
    name: "Courtyard Heirloom",
    price: 41000,
    picture: "/images/new-arrivals-banner.jpg",
    colour: "Ruby & Gold",
    kind: "Heritage silk",
    note: `${HOUSE_NAME} festive weave photographed at dusk.`,
  },
  {
    id: "muse-rosewood-brocade",
    name: "Rosewood Jangla",
    price: 35600,
    picture: "/images/rose-banarasi.jpg",
    colour: "Rosewood",
    kind: "Brocade silk",
    note: "Continuous floral vine across six yards of silk.",
  },
  {
    id: "muse-sindoor-pallu",
    name: "Sindoor Bridal Pallu",
    price: 44500,
    picture: "/images/crimson-banarasi.jpg",
    colour: "Deep Kumkum",
    kind: "Bridal silk",
    note: "Heavy ceremonial pallu in real tested zari.",
  },
  {
    id: "muse-peacock-dusk",
    name: "Peacock Dusk Weave",
    price: 32900,
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Peacock Slate",
    kind: "Shot silk",
    note: "Two-tone warp and weft shifting under lamplight.",
  },
  {
    id: "muse-marigold-loom",
    name: "Marigold Handloom",
    price: 28900,
    picture: "/images/mustard-cotton.jpg",
    colour: "Marigold",
    kind: "Handloom silk",
    note: "Sunlit mustard-gold weave from the pitloom.",
  },
];

export const endlessSareeSection: ClothSectionData = {
  id: "endless-saree",
  index: "05 · The Muse",
  navLabel: "The Muse",
  headingLead: endlessSareeCopy.headingLead,
  headingShine: endlessSareeCopy.headingShine,
  subtitle: endlessPanels[0].note,
  ctaLabel: endlessSareeCopy.addToBagLabel,
  ctaHref: "#all-sarees",
  ctaIcon: "plus",
  surface: "dark",
  items: endlessPanels,
};
