import { HOUSE_NAME, type ClothItem, type ClothSectionData } from "../house";

export interface ReelFilmItem extends ClothItem {
  reelTag: string;
  duration: string;
  durationSec: number;
  location: string;
  videoSrc: string;
}

export interface FilmsCopy {
  eyebrow: string;
  headingLead: string;
  headingShine: string;
  caption: string;
  prevLabel: string;
  nextLabel: string;
  pauseStripLabel: string;
  playStripLabel: string;
  openReelLabel: string;
  closeStoryLabel: string;
  muteLabel: string;
  unmuteLabel: string;
  addToBagLabel: string;
  addedToBagLabel: string;
  wishlistLabel: string;
  currencySymbol: string;
}

export const filmsCopy: FilmsCopy = {
  eyebrow: "— THE MUSE REELS",
  headingLead: "Silk,",
  headingShine: "in motion.",
  caption:
    "Drapes filmed the way they are lived in — lamp rooms, temple lanes, a morning by the sea. Tap the centre reel to watch it full screen, with sound.",
  prevLabel: "Previous reel",
  nextLabel: "Next reel",
  pauseStripLabel: "Pause film strip",
  playStripLabel: "Play film strip",
  openReelLabel: "Watch reel full screen",
  closeStoryLabel: "Close reel",
  muteLabel: "Mute sound",
  unmuteLabel: "Unmute sound",
  addToBagLabel: "Add to bag",
  addedToBagLabel: "Added to bag",
  wishlistLabel: "Save to wishlist",
  currencySymbol: "₹",
};

export const reelFilms: ReelFilmItem[] = [
  {
    id: "reel-01",
    reelTag: "REEL 01",
    duration: "0:16",
    durationSec: 16,
    name: "Ponni Kanchipuram",
    price: 32800,
    picture: "/images/mustard-cotton.jpg",
    colour: "Antique Gold",
    kind: "TISSUE KANJIVARAM",
    location: "Lamp room, Kanchipuram",
    videoSrc: "/videos/home-hero.mp4",
  },
  {
    id: "reel-02",
    reelTag: "REEL 02",
    duration: "0:31",
    durationSec: 31,
    name: "Marina Morning",
    price: 18400,
    picture: "/images/ivory-organza.jpg",
    colour: "Warm Ivory",
    kind: "HAND-BLOCK SILK",
    location: "Mylapore to the sea",
    videoSrc: "/videos/saree-collection-hero.mp4",
  },
  {
    id: "reel-03",
    reelTag: "REEL 03",
    duration: "0:17",
    durationSec: 17,
    name: "Kaali Banarasi",
    price: 36400,
    picture: "/images/crimson-banarasi.jpg",
    colour: "Kumkum & Charcoal",
    kind: "BANARASI KATAN",
    location: "Studio, Varanasi red",
    videoSrc: "/videos/new-arrivals-hero.mp4",
  },
  {
    id: "reel-04",
    reelTag: "REEL 04",
    duration: "0:15",
    durationSec: 15,
    name: "Pachai Pattu",
    price: 29500,
    picture: "/images/new-arrivals-banner.jpg",
    colour: "Olive & Gold",
    kind: "KANJIVARAM SILK",
    location: "The bride's chamber",
    videoSrc: "/videos/new-arrivals-banner.mp4",
  },
  {
    id: "reel-05",
    reelTag: "REEL 05",
    duration: "0:38",
    durationSec: 38,
    name: "Galli Sindoor",
    price: 27900,
    picture: "/images/rose-banarasi.jpg",
    colour: "Sindoor Red",
    kind: "GEORGETTE SILK",
    location: "Old-city lanes",
    videoSrc: "/videos/home-hero.mp4",
  },
  {
    id: "reel-06",
    reelTag: "REEL 06",
    duration: "0:22",
    durationSec: 22,
    name: "Neelam Dusk",
    price: 31200,
    picture: "/images/midnight-blue-saree.jpg",
    colour: "Midnight Indigo",
    kind: "KORVAI SILK",
    location: `${HOUSE_NAME} courtyard`,
    videoSrc: "/videos/saree-collection-hero.mp4",
  },
  {
    id: "reel-07",
    reelTag: "REEL 07",
    duration: "0:19",
    durationSec: 19,
    name: "Mandapam Zari",
    price: 42500,
    picture: "/images/crimson-banarasi.jpg",
    colour: "Deep Kumkum",
    kind: "BRIDAL BROCADE",
    location: "Sanctuary portico",
    videoSrc: "/videos/new-arrivals-hero.mp4",
  },
];

export const filmsSection: ClothSectionData = {
  id: "films",
  index: "08 · Reels",
  navLabel: "Reels",
  headingLead: filmsCopy.headingLead,
  headingShine: filmsCopy.headingShine,
  subtitle: filmsCopy.caption,
  ctaLabel: filmsCopy.addToBagLabel,
  ctaHref: "#bridal-lamps",
  ctaIcon: "plus",
  surface: "white",
  items: reelFilms,
};
