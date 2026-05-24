export interface SocialLink {
  name: string;
  href: string;
}

export interface BrandPalette {
  accent: string;
  onAccent: string;
  bg: string;
  ink: string;
  inkMuted: string;
}

export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  socials: SocialLink[];
  brand: BrandPalette;
}

export const business: BusinessDetails = {
  name: "LUMEN",
  tagline: "An independent quarterly on the craft of design.",
  email: "editor@lumen.palmstreetweb.design",
  phone: "(212) 555-0142",
  address: "Issue Four available — Spring 2026, mailed worldwide.",
  url: "https://lumen.palmstreetweb.design",
  socials: [
    { name: "Instagram", href: "https://instagram.com/lumen.journal" },
    { name: "Are.na", href: "https://are.na/lumen-journal" },
    { name: "Newsletter", href: "#subscribe" },
  ],
  brand: {
    accent: "#C5421B",
    onAccent: "#FBF5EA",
    bg: "#F5F0E6",
    ink: "#1A1612",
    inkMuted: "#6B5F52",
  },
};
