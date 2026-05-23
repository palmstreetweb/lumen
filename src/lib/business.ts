// Single source of truth for core business details
export interface SocialLink {
  name: string;
  href: string;
}

export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  socials: SocialLink[];
}

export const business: BusinessDetails = {
  name: "STARTER CO",
  tagline: "Build templates faster with our clean agnostic starter.",
  email: "hello@starter.palmstreetweb.design",
  phone: "(555) 123-4567",
  address: "123 Palm Street, Suite 100, San Francisco, CA 94107",
  url: "https://starter.palmstreetweb.design",
  socials: [
    { name: "Instagram", href: "https://instagram.com/starter" },
    { name: "LinkedIn", href: "https://linkedin.com/company/starter" },
    { name: "X", href: "https://x.com/starter" },
  ]
};
