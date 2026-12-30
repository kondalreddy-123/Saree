import { HOUSE_ESTD_YEAR, HOUSE_NAME, type ClothSectionData } from "../house";
import { whatsappGeneralLink } from "../../lib/whatsapp";

export interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: FooterLinkItem[];
}

export interface FooterCopy {
  houseName: string;
  brandDescription: string;
  taglineLine1: string;
  taglineLine2: string;
  emailPlaceholder: string;
  emailLabel: string;
  subscribeLabel: string;
  subscribedMessage: string;
  smallPrint: string;
  legalLinks: FooterLinkItem[];
  fallbackPicture: string;
}

export const footerCopy: FooterCopy = {
  houseName: HOUSE_NAME,
  brandDescription: `Handwoven heritage silk sarees from ${HOUSE_NAME}, presented with weave, colour, and care clarity.`,
  taglineLine1: "Woven with heritage.",
  taglineLine2: "Draped for today.",
  emailPlaceholder: "Your email address",
  emailLabel: "Newsletter email address",
  subscribeLabel: "Subscribe",
  subscribedMessage: `Thank you for joining the ${HOUSE_NAME} house journal.`,
  smallPrint: `© ${new Date().getFullYear()} ${HOUSE_NAME}, Kanchipuram. Estd ${HOUSE_ESTD_YEAR}.`,
  legalLinks: [
    { label: "Privacy Policy", href: "/contact#faq" },
    { label: "Terms & Conditions", href: "/contact#returns" },
  ],
  fallbackPicture: "/images/crimson-banarasi.jpg",
};

export const footerColumns: FooterColumn[] = [
  {
    heading: "Quick Links",
    links: [
      { label: "Home", href: "#hanging-silk" },
      { label: "Shop", href: "#all-sarees" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Customer Support",
    links: [
      { label: "FAQs", href: "/contact#faq" },
      { label: "Shipping", href: "/contact#shipping" },
      { label: "Returns & Refunds", href: "/contact#returns" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "WhatsApp", href: whatsappGeneralLink(), external: true },
      { label: "Instagram (Placeholder)", href: "#instagram-placeholder" },
      { label: "Email (Placeholder)", href: "mailto:hello@yourstore-placeholder.com" },
    ],
  },
];

export const footerSection: ClothSectionData = {
  id: "footer",
  index: `11 · ${HOUSE_NAME}`,
  headingLead: footerCopy.taglineLine1,
  headingShine: footerCopy.taglineLine2,
  subtitle: footerCopy.smallPrint,
  ctaLabel: footerCopy.subscribeLabel,
  ctaHref: "#opening",
  ctaIcon: "arrow",
  surface: "bridal",
  isFooter: true,
  items: [
    {
      id: "footer-crimson",
      name: `${HOUSE_NAME} Flagship Atelier`,
      price: 0,
      picture: footerCopy.fallbackPicture,
      colour: "Deep Kumkum Red",
      kind: "House Salon",
    },
  ],
};
