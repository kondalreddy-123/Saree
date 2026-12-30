import { HOUSE_NAME } from "../house";

export interface ExtraNavLink {
  label: string;
  to: string;
}

export interface NavigationData {
  brand: string;
  brandHref: string;
  ariaLabel: string;
  ctaLabel: string;
  ctaHref: string;
  extraLinks: ExtraNavLink[];
  wishlistLabel: string;
  bagLabel: string;
  wishlistEmpty: string;
  bagEmpty: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export const navigationData: NavigationData = {
  brand: HOUSE_NAME,
  brandHref: "#opening",
  ariaLabel: `${HOUSE_NAME} primary navigation`,
  ctaLabel: "Visit the Store",
  ctaHref: "#footer",
  extraLinks: [
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ],
  wishlistLabel: "Wishlist",
  bagLabel: "Bag",
  wishlistEmpty: `No saved ${HOUSE_NAME} drapes yet.`,
  bagEmpty: `Your ${HOUSE_NAME} bag is empty.`,
  openMenuLabel: `Open ${HOUSE_NAME} menu`,
  closeMenuLabel: `Close ${HOUSE_NAME} menu`,
};
