import { HOUSE_ESTD_YEAR, HOUSE_NAME } from "../house";

export interface AboutPillar {
  title: string;
  body: string;
}

export const aboutData = {
  eyebrow: `— Our House · Est. ${HOUSE_ESTD_YEAR}`,
  headingLead: "About",
  headingShine: HOUSE_NAME,
  intro: `${HOUSE_NAME} is a heritage silk saree house dedicated to handwoven Kanchipuram and Banarasi drapes that move with the softness and weight of true cloth.`,
  heroImage: "/images/new-arrivals-banner.jpg",
  heroAlt: `${HOUSE_NAME} silk saree collection`,
  storyHeading: "Our Story",
  storyParagraphs: [
    `Founded in ${HOUSE_ESTD_YEAR}, ${HOUSE_NAME} began with a quiet respect for the pitloom, pure mulberry silk, and tested silver-core zari.`,
    "Each saree is selected and presented with complete weave, colour, and care details so every visitor understands the drape before enquiring.",
  ],
  storyImage: "/images/crimson-banarasi.jpg",
  storyAlt: `${HOUSE_NAME} heirloom crimson silk weave`,
  pillars: [
    {
      title: "Mission",
      body: "To preserve heirloom Indian weaving traditions and make every saree transparent in craft, fabric, and care.",
    },
    {
      title: "Vision",
      body: "To be a trusted silk house where tradition meets thoughtful modern presentation for every celebration.",
    },
    {
      title: "Quality Commitment",
      body: "Every weave is inspected for thread tension, border alignment, zari finish, and lasting drape before leaving the house.",
    },
  ] as AboutPillar[],
  ctaLabel: "Explore All Sarees",
  ctaHref: "/#all-sarees",
  contactCtaLabel: "Contact Us",
  contactCtaHref: "/contact",
};

export const contactData = {
  eyebrow: `— Reach ${HOUSE_NAME}`,
  headingLead: "Contact",
  headingShine: "the House.",
  intro:
    "Have a question about a weave, colour, availability, or care? Reach out via WhatsApp or leave a message below.",
  whatsappButtonLabel: "Enquire on WhatsApp",
  whatsappNote:
    "Opens WhatsApp with a pre-filled enquiry. Your message is sent only when you press Send in WhatsApp.",
  emailLabel: "Email (Placeholder)",
  emailPlaceholder: "hello@yourstore-placeholder.com",
  socialHeading: "Social",
  socialLinks: [
    { label: "Instagram (Placeholder)", href: "#instagram-placeholder" },
    { label: "Facebook (Placeholder)", href: "#facebook-placeholder" },
    { label: "Pinterest (Placeholder)", href: "#pinterest-placeholder" },
  ],
  formHeading: "Send a Message",
  nameLabel: "Name",
  namePlaceholder: "Your full name",
  emailInputLabel: "Email",
  emailInputPlaceholder: "you@example.com",
  messageLabel: "Message",
  messagePlaceholder: "Tell us which saree or occasion you are looking for...",
  submitLabel: "Send Message",
  submittedNotice:
    "Thank you — this demo form recorded your message locally. For a real enquiry, please use the WhatsApp button.",
  supportHeading: "Customer Support",
  supportItems: [
    {
      id: "faq",
      title: "FAQs",
      body: "Every enquiry opens WhatsApp directly so you can confirm weave details, colour tones, and availability before deciding.",
    },
    {
      id: "shipping",
      title: "Shipping",
      body: "Shipping timelines and dispatch options are confirmed directly during your WhatsApp enquiry based on your city.",
    },
    {
      id: "returns",
      title: "Returns & Refunds",
      body: "Return and exchange terms depend on the weave and customisation. Confirm exact eligibility on WhatsApp before confirming.",
    },
  ],
};
