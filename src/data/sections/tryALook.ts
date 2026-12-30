import type { ClothItem, ClothSectionData } from "../house";

export interface LookPiece extends ClothItem {
  wearX: number;
  wearY: number;
  wearScale: number;
}

export interface LookProfile {
  id: string;
  name: string;
  picture: string;
  colour: string;
  kind: string;
  pieces: LookPiece[];
}

export interface TryALookCopy {
  eyebrow: string;
  headingLead: string;
  headingShine: string;
  subtitle: string;
  prevLabel: string;
  nextLabel: string;
  ofTotalSeparator: string;
  sixPiecesNote: string;
  addPieceLabel: string;
  addFullLookLabel: string;
  addedFullLookLabel: string;
  wishlistLabel: string;
  currencySymbol: string;
}

export const tryALookCopy: TryALookCopy = {
  eyebrow: "— Styled head to toe",
  headingLead: "Try the",
  headingShine: "Look.",
  subtitle: "Point at or hold a piece to see how she wears it.",
  prevLabel: "Previous look",
  nextLabel: "Next look",
  ofTotalSeparator: "of",
  sixPiecesNote: "Six pieces, 10% less",
  addPieceLabel: "Add piece to bag",
  addFullLookLabel: "Add full look to bag",
  addedFullLookLabel: "Full look in bag",
  wishlistLabel: "Save full look to wishlist",
  currencySymbol: "₹",
};

function makePieces(
  lookId: string,
  sareeName: string,
  sareePrice: number,
  sareePic: string,
  sareeColour: string,
  blouseName: string,
  blousePrice: number,
  blousePic: string
): LookPiece[] {
  return [
    {
      id: `${lookId}-saree`,
      name: sareeName,
      price: sareePrice,
      picture: sareePic,
      colour: sareeColour,
      kind: "Saree",
      wearX: 50,
      wearY: 54,
      wearScale: 1.38,
    },
    {
      id: `${lookId}-blouse`,
      name: blouseName,
      price: blousePrice,
      picture: blousePic,
      colour: sareeColour,
      kind: "Blouse",
      wearX: 50,
      wearY: 32,
      wearScale: 1.85,
    },
    {
      id: `${lookId}-choker`,
      name: "Temple Pearl Choker",
      price: 8800,
      picture: "/images/ivory-organza.jpg",
      colour: "Antique Gold",
      kind: "Jewellery",
      wearX: 50,
      wearY: 22,
      wearScale: 2.25,
    },
    {
      id: `${lookId}-jhumka`,
      name: "Kemp Jhumka Pair",
      price: 4900,
      picture: "/images/crimson-banarasi.jpg",
      colour: "Gold & Ruby",
      kind: "Jewellery",
      wearX: 46,
      wearY: 16,
      wearScale: 2.4,
    },
    {
      id: `${lookId}-bangles`,
      name: "Gold & Silk Bangles",
      price: 3400,
      picture: "/images/mustard-cotton.jpg",
      colour: "Old Gold",
      kind: "Jewellery",
      wearX: 40,
      wearY: 48,
      wearScale: 2.1,
    },
    {
      id: `${lookId}-oddiyanam`,
      name: "Conch Shell Oddiyanam",
      price: 10400,
      picture: "/images/rose-banarasi.jpg",
      colour: "Antique Gold",
      kind: "Waistband",
      wearX: 50,
      wearY: 44,
      wearScale: 2.1,
    },
  ];
}

export const lookProfiles: LookProfile[] = [
  {
    id: "look-kumkum",
    name: "Kumkum Bride",
    picture: "/images/crimson-banarasi.jpg",
    colour: "Kumkum Red",
    kind: "Bridal Kanchipuram",
    pieces: makePieces(
      "look-kumkum",
      "Kumkum Kanchipuram with Zari Pallu",
      28400,
      "/images/crimson-banarasi.jpg",
      "Kumkum Red",
      "Crimson Brocade Blouse",
      4200,
      "/images/rose-banarasi.jpg"
    ),
  },
  {
    id: "look-magenta",
    name: "Magenta Shot",
    picture: "/images/rose-banarasi.jpg",
    colour: "Magenta & Violet",
    kind: "Shot Silk",
    pieces: makePieces(
      "look-magenta",
      "Magenta Shot Silk with Peacock Zari",
      26800,
      "/images/rose-banarasi.jpg",
      "Magenta",
      "Deep Violet Silk Blouse",
      3900,
      "/images/midnight-blue-saree.jpg"
    ),
  },
  {
    id: "look-marigold",
    name: "Marigold Courtyard",
    picture: "/images/mustard-cotton.jpg",
    colour: "Old Gold",
    kind: "Handloom Silk",
    pieces: makePieces(
      "look-marigold",
      "Marigold Gold Temple Weave",
      21500,
      "/images/mustard-cotton.jpg",
      "Marigold",
      "Turmeric Zari Silk Blouse",
      3600,
      "/images/new-arrivals-banner.jpg"
    ),
  },
  {
    id: "look-turquoise",
    name: "Turquoise Tide",
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Peacock Teal",
    kind: "Kanchipuram Silk",
    pieces: makePieces(
      "look-turquoise",
      "Turquoise Kanjivaram with Fish Pallu",
      24600,
      "/images/midnight-blue-saree.jpg",
      "Turquoise",
      "Coral Rose Silk Blouse",
      3900,
      "/images/rose-banarasi.jpg"
    ),
  },
  {
    id: "look-ivory",
    name: "Morning Ivory",
    picture: "/images/ivory-organza.jpg",
    colour: "Warm Ivory",
    kind: "Organza Silk",
    pieces: makePieces(
      "look-ivory",
      "Ivory Gold Tissue Organza",
      22900,
      "/images/ivory-organza.jpg",
      "Ivory",
      "Champagne Zari Blouse",
      3800,
      "/images/mustard-cotton.jpg"
    ),
  },
  {
    id: "look-atelier",
    name: "Courtyard Festive",
    picture: "/images/new-arrivals-banner.jpg",
    colour: "Antique Gold",
    kind: "Heritage Silk",
    pieces: makePieces(
      "look-atelier",
      "Courtyard Festive Brocade",
      29200,
      "/images/new-arrivals-banner.jpg",
      "Ruby & Gold",
      "Kumkum Velvet Blouse",
      4400,
      "/images/crimson-banarasi.jpg"
    ),
  },
  {
    id: "look-indigo",
    name: "Midnight Zari",
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Midnight Blue",
    kind: "Banarasi Silk",
    pieces: makePieces(
      "look-indigo",
      "Midnight Indigo Kadhua Silk",
      25800,
      "/images/midnight-blue-saree.jpg",
      "Indigo",
      "Silver Zari Silk Blouse",
      4100,
      "/images/ivory-organza.jpg"
    ),
  },
  {
    id: "look-rosewood",
    name: "Rosewood Heritage",
    picture: "/images/rose-banarasi.jpg",
    colour: "Rosewood",
    kind: "Brocade Silk",
    pieces: makePieces(
      "look-rosewood",
      "Rosewood Banarasi Jangla",
      27400,
      "/images/rose-banarasi.jpg",
      "Rosewood",
      "Antique Gold Silk Blouse",
      4000,
      "/images/mustard-cotton.jpg"
    ),
  },
];

export const tryALookSection: ClothSectionData = {
  id: "try-a-look",
  index: "04 · Try the Look",
  navLabel: "Try the Look",
  headingLead: tryALookCopy.headingLead,
  headingShine: tryALookCopy.headingShine,
  subtitle: tryALookCopy.subtitle,
  ctaLabel: tryALookCopy.addFullLookLabel,
  ctaHref: "#endless-saree",
  ctaIcon: "plus",
  surface: "white",
  items: lookProfiles.map((l) => ({
    id: l.id,
    name: l.name,
    price: l.pieces.reduce((sum, p) => sum + p.price, 0),
    picture: l.picture,
    colour: l.colour,
    kind: l.kind,
  })),
};
