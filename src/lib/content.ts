import { business } from "./business";

export interface NavLink {
  name: string;
  href: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

export interface Story {
  slug: string;
  kicker: string;
  title: string;
  dek: string;
  readTime: string;
  image: ImageRef;
}

export interface Issue {
  number: string;
  season: string;
  theme: string;
  cover: ImageRef;
}

export interface Contributor {
  slug: string;
  name: string;
  role: string;
  city: string;
  bio: string;
  longBio: string[];
  selectedWork: { title: string; venue: string; year: string }[];
  image: ImageRef;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Interest {
  value: string;
  label: string;
}

export const interests: Interest[] = [
  { value: "all", label: "Everything Lumen publishes" },
  { value: "essays", label: "Long-form essays only" },
  { value: "interviews", label: "Interviews with practitioners" },
  { value: "studio-notes", label: "Studio notes & process" },
  { value: "issues", label: "New issue announcements" },
];

export const navLinks: NavLink[] = [
  { name: "Stories", href: "#stories" },
  { name: "Issues", href: "#issues" },
  { name: "Contributors", href: "#contributors" },
  { name: "Masthead", href: "#masthead" },
];

export const heroContent = {
  issueLabel: "Issue Four · Spring 2026",
  theme: "Restraint",
  lede: "An independent quarterly published from a small room on Lafayette Street — printed slowly, mailed worldwide, written by practitioners.",
  ctaPrimary: { text: "Read Issue Four", href: "#stories" },
  ctaSecondary: { text: "Order in Print — $24", href: "#subscribe" },
  image: {
    src: "/images/hero.jpg",
    alt: "An editor sketching layout marks across an open spread on a warm wooden desk.",
  } as ImageRef,
};

export const editorsNote = {
  attribution: "From the Editor — Elena Soto",
  body: "Restraint is not the absence of intent. It is the discipline of leaving the room before the room is finished — the trust that less, held longer, accumulates into more. This issue is for the practitioners we couldn't stop thinking about: the ones whose work whispers in a culture that shouts.",
  signoff: "Welcome to Issue Four.",
};

export const stories: Story[] = [
  {
    slug: "atelier-of-quiet-things",
    kicker: "Profile",
    title: "The Atelier of Quiet Things",
    dek: "Inside a Mexico City studio where every commission begins with a six-week pause — and why the work, when it arrives, is invariably correct.",
    readTime: "18 min",
    image: {
      src: "/images/gallery-01.jpg",
      alt: "A craftsperson in a workshop apron threading a delicate seam by hand.",
    },
  },
  {
    slug: "twelve-letters-yves-rouvier",
    kicker: "Conversation",
    title: "Twelve Letters with Yves Rouvier",
    dek: "An exchange spanning fourteen months on what a typeface owes its reader, conducted entirely by handwritten post.",
    readTime: "32 min",
    image: {
      src: "/images/gallery-02.jpg",
      alt: "A designer mid-presentation, gesturing toward an unseen audience in a sunlit studio.",
    },
  },
  {
    slug: "color-of-a-long-tuesday",
    kicker: "Essay",
    title: "The Color of a Long Tuesday",
    dek: "On the small, recurring decisions that quietly make a room — and on the danger of mistaking taste for memory.",
    readTime: "14 min",
    image: {
      src: "/images/gallery-03.jpg",
      alt: "A close collaboration over a laptop and printed material on a warm desk surface.",
    },
  },
  {
    slug: "rooms-without-edges",
    kicker: "Notebook",
    title: "Rooms Without Edges",
    dek: "Field notes from three Tokyo apartments where the architecture refuses to declare itself.",
    readTime: "9 min",
    image: {
      src: "/images/about.jpg",
      alt: "A sunlit corner workspace with plants, ceramics, and a still cup of coffee.",
    },
  },
];

export const issues: Issue[] = [
  {
    number: "IV",
    season: "Spring 2026",
    theme: "Restraint",
    cover: {
      src: "/images/about.jpg",
      alt: "Issue Four cover — a quiet workspace photograph in warm light.",
    },
  },
  {
    number: "III",
    season: "Winter 2025",
    theme: "Repair",
    cover: {
      src: "/images/cta.jpg",
      alt: "Issue Three cover — hands resting beside a keyboard and coffee.",
    },
  },
  {
    number: "II",
    season: "Autumn 2025",
    theme: "Slowness",
    cover: {
      src: "/images/gallery-01.jpg",
      alt: "Issue Two cover — a craftsperson in apron sewing by hand.",
    },
  },
  {
    number: "I",
    season: "Summer 2025",
    theme: "Beginnings",
    cover: {
      src: "/images/gallery-02.jpg",
      alt: "Issue One cover — a designer mid-presentation in a sunlit room.",
    },
  },
];

export const contributors: Contributor[] = [
  {
    slug: "elena-soto",
    name: "Elena Soto",
    role: "Editor-in-Chief",
    city: "New York",
    bio: "Founded Lumen after fifteen years editing design pages at larger magazines. Believes the long sentence is making a quiet comeback.",
    longBio: [
      "Elena Soto founded Lumen in 2024 after fifteen years editing the design pages of larger magazines — the kind printed on glossy stock and stacked in dentist offices. Lumen, by deliberate contrast, is matte, mailed, and small.",
      "The editorial position is straightforward: cover the practitioners whose work resists trend cycles, and give every story the space it needs. Issues run twice the length of most peers and arrive twice as slowly. Subscribers, so far, do not seem to mind.",
      "Outside the journal, Elena teaches a single seminar each spring on long-form criticism, and keeps a small studio of three on Lafayette Street.",
    ],
    selectedWork: [
      { title: "Issue Four — Restraint", venue: "Lumen Journal", year: "2026" },
      { title: "The Long Sentence (essay)", venue: "Are.na Annual", year: "2025" },
      { title: "Editing Slowness (lecture)", venue: "Cooper Union", year: "2024" },
    ],
    image: {
      src: "/images/gallery-02.jpg",
      alt: "Elena Soto mid-presentation in a sunlit editorial studio.",
    },
  },
  {
    slug: "marcus-okafor",
    name: "Marcus Okafor",
    role: "Senior Writer",
    city: "London",
    bio: "Writes long-form profiles of practitioners working at the edge of architecture and craft. Three pieces published per year, never more.",
    longBio: [
      "Marcus Okafor writes long-form profiles for Lumen — typically two to three pieces per year, each researched over several months and reported in person from the practitioner's studio.",
      "Prior to Lumen, Marcus covered architecture for a London weekly and contributed essays to a number of small-circulation journals. The writing tends to circle craft: how a thing is made, how the making changes the maker, what is lost when either is rushed.",
    ],
    selectedWork: [
      { title: "The Atelier of Quiet Things", venue: "Lumen Issue IV", year: "2026" },
      { title: "On Slow Architecture", venue: "Disegno", year: "2024" },
      { title: "A Year with the Stonecutter", venue: "Lumen Issue I", year: "2025" },
    ],
    image: {
      src: "/images/gallery-01.jpg",
      alt: "Marcus Okafor at work in a craftsperson's apron in a quiet studio.",
    },
  },
  {
    slug: "anya-ren",
    name: "Anya Ren",
    role: "Photo Director",
    city: "Mexico City",
    bio: "Directs Lumen's photography from a converted warehouse studio. Shoots only available light, on film, with one assistant.",
    longBio: [
      "Anya Ren directs photography for Lumen and shoots most of the issue covers personally. Available light only, medium-format film, one assistant, no client revisions — the constraints are part of the work.",
      "Before joining Lumen, Anya spent eight years in commercial editorial in Mexico City and Los Angeles. The return to slow photography came for the same reason most contributors here return to slow things: the results, eventually, are better.",
    ],
    selectedWork: [
      { title: "Covers I–IV", venue: "Lumen Journal", year: "2025–2026" },
      { title: "Quiet Rooms (monograph)", venue: "Editorial RM", year: "2024" },
      { title: "Light Notes", venue: "Aperture (online)", year: "2023" },
    ],
    image: {
      src: "/images/gallery-03.jpg",
      alt: "Anya Ren in a warmly lit studio reviewing prints on a laptop.",
    },
  },
];

export const subscribeContent = {
  heading: "A quarterly journal, mailed slowly.",
  body: "Four issues a year. Print, with a digital companion. No banner ads, no algorithm. Pick what arrives in your inbox between issues.",
  cta: "Subscribe — $24 / issue",
  successHeading: "You're in.",
  successBody: "We'll write when there's something worth reading. Until then — go read a long thing.",
};

export const faqContent = {
  heading: "On the journal",
  items: [
    {
      question: "How often does Lumen publish?",
      answer:
        "Four print issues a year, mailed at the start of each season. Between issues, the desk publishes a short letter every other Friday, by email only.",
    },
    {
      question: "Why so few stories per issue?",
      answer:
        "Each issue contains six to eight pieces, longer than most readers expect. We chose length over breadth from the first issue and have not regretted it.",
    },
    {
      question: "Can I submit a pitch?",
      answer:
        "Yes — pitches go to editor@lumen.palmstreetweb.design. Expect a reply within four weeks, and a slow process from there. The journal commissions roughly twenty pieces a year.",
    },
    {
      question: "Is there a digital edition?",
      answer:
        "Subscribers receive a digital companion to each issue — same writing, no print. Standalone digital subscriptions are available at a lower rate.",
    },
  ] as FaqItem[],
};

export const footerContent = {
  copyright: `© ${new Date().getFullYear()} ${business.name} Journal. Printed in New York.`,
  links: [
    { name: "Submissions", href: "mailto:editor@lumen.palmstreetweb.design" },
    { name: "Stockists", href: "#issues" },
    { name: "Privacy", href: "#privacy" },
  ] as NavLink[],
};

export const metadata = {
  title: `${business.name} — ${business.tagline}`,
  description:
    "Lumen is an independent quarterly journal on the craft of design — long-form essays, slow profiles, and rigorously edited photography, mailed four times a year.",
  ogImage: "/opengraph-image",
};
