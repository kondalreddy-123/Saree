import { HOUSE_NAME, type ClothItem, type ClothSectionData } from "../house";

export interface HangingSilkItem extends ClothItem {
  warp: [number, number, number];
  weft: [number, number, number];
  swatchGradient: string;
}

export interface HangingSilkCopy {
  headlineLeftTop: string;
  headlineLeftBottom: string;
  headlineRightTop: string;
  headlineRightBottom: string;
  subtitle: string;
  tryLookLabel: string;
  tryLookHref: string;
  browseRackLabel: string;
  browseRackHref: string;
  addToBagLabel: string;
  addedToBagLabel: string;
  prevSilkLabel: string;
  nextSilkLabel: string;
  wishlistLabel: string;
  currencySymbol: string;
}

export const hangingSilkCopy: HangingSilkCopy = {
  headlineLeftTop: "Silk",
  headlineLeftBottom: "for the",
  headlineRightTop: "woven",
  headlineRightBottom: "divine.",
  subtitle: `Handwoven silk sarees from the temple looms of ${HOUSE_NAME}, bordered in real zari.`,
  tryLookLabel: "Try the look",
  tryLookHref: "#try-a-look",
  browseRackLabel: "Browse the rack",
  browseRackHref: "#clothes-rail",
  addToBagLabel: "Add to bag",
  addedToBagLabel: "Added to bag",
  prevSilkLabel: "Previous silk",
  nextSilkLabel: "Next silk",
  wishlistLabel: "Save silk to wishlist",
  currencySymbol: "₹",
};

export const hangingSilks: HangingSilkItem[] = [
  {
    id: "hanging-kumkum",
    name: "Kumkum Temple Silk",
    price: 31500,
    picture: "/images/crimson-banarasi.jpg",
    colour: "Kumkum red on maroon",
    kind: "Kanchipuram silk",
    warp: [0.58, 0.08, 0.16],
    weft: [0.22, 0.04, 0.1],
    swatchGradient: "linear-gradient(135deg, #8c1628 0%, #3b0812 100%)",
  },
  {
    id: "hanging-magenta",
    name: "Magenta Shot Silk",
    price: 29800,
    picture: "/images/rose-banarasi.jpg",
    colour: "Shot silk, magenta on violet",
    kind: "Shot silk",
    warp: [0.68, 0.09, 0.38],
    weft: [0.22, 0.06, 0.42],
    swatchGradient: "linear-gradient(135deg, #b81966 0%, #3d126b 100%)",
  },
  {
    id: "hanging-saffron",
    name: "Saffron Marigold Silk",
    price: 24600,
    picture: "/images/mustard-cotton.jpg",
    colour: "Saffron on burnt umber",
    kind: "Pure silk",
    warp: [0.76, 0.38, 0.08],
    weft: [0.38, 0.14, 0.05],
    swatchGradient: "linear-gradient(135deg, #d16818 0%, #66240c 100%)",
  },
  {
    id: "hanging-peacock",
    name: "Peacock Teak Silk",
    price: 27400,
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Peacock teal on slate",
    kind: "Kanchipuram silk",
    warp: [0.12, 0.38, 0.38],
    weft: [0.06, 0.16, 0.24],
    swatchGradient: "linear-gradient(135deg, #216666 0%, #102a3d 100%)",
  },
  {
    id: "hanging-rani",
    name: "Rani Zari Brocade",
    price: 33200,
    picture: "/images/new-arrivals-banner.jpg",
    colour: "Rani pink on rosewood",
    kind: "Brocade silk",
    warp: [0.72, 0.12, 0.34],
    weft: [0.34, 0.06, 0.18],
    swatchGradient: "linear-gradient(135deg, #bf1e5a 0%, #59102e 100%)",
  },
  {
    id: "hanging-midnight",
    name: "Midnight Indigo Zari",
    price: 28900,
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Indigo on deep navy",
    kind: "Banarasi silk",
    warp: [0.12, 0.16, 0.46],
    weft: [0.05, 0.07, 0.22],
    swatchGradient: "linear-gradient(135deg, #1f2b78 0%, #0d1238 100%)",
  },
  {
    id: "hanging-gold",
    name: "Antique Gold Tissue",
    price: 35400,
    picture: "/images/mustard-cotton.jpg",
    colour: "Old gold on bronze",
    kind: "Tissue silk",
    warp: [0.68, 0.52, 0.22],
    weft: [0.32, 0.22, 0.09],
    swatchGradient: "linear-gradient(135deg, #b58c3b 0%, #543a16 100%)",
  },
  {
    id: "hanging-ivory",
    name: "Ivory Pearl Kora",
    price: 21800,
    picture: "/images/ivory-organza.jpg",
    colour: "Warm ivory on champagne",
    kind: "Kora silk",
    warp: [0.88, 0.83, 0.72],
    weft: [0.58, 0.5, 0.38],
    swatchGradient: "linear-gradient(135deg, #e5dac2 0%, #998360 100%)",
  },
];

export const hangingSilkSection: ClothSectionData = {
  id: "hanging-silk",
  index: "02 · Hanging Silk",
  navLabel: "Home",
  headingLead: "Silk woven for",
  headingShine: "the divine",
  subtitle: hangingSilkCopy.subtitle,
  ctaLabel: hangingSilkCopy.tryLookLabel,
  ctaHref: hangingSilkCopy.tryLookHref,
  ctaIcon: "arrow",
  surface: "plum",
  items: hangingSilks,
};
