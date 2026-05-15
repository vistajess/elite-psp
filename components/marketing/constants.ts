import type { FeaturedModel } from "@/lib/model";

export const MARQUEE = [
  "Discretion", "·", "Elegance", "·", "Exclusivity", "·",
  "Verified Companions", "·", "By Appointment Only", "·",
  "Absolute Privacy", "·", "Refined Companionship", "·",
  "International Travel", "·", "Cultural Connection", "·",
];

export const STEPS = [
  {
    num: "01",
    title: "Browse",
    body: "Explore curated profiles of verified companions — each with a detailed biography, full service listing, and personal gallery.",
  },
  {
    num: "02",
    title: "Connect",
    body: "Reach out via discreet, encrypted channels. Every enquiry is acknowledged with absolute confidentiality.",
  },
  {
    num: "03",
    title: "Experience",
    body: "From intimate dinners to extended international travel — every encounter is crafted entirely around your vision.",
  },
];

export const PILLARS = [
  {
    title: "Absolute Discretion",
    body: "Privacy is not a feature — it is the foundation. No records retained beyond what is strictly necessary.",
  },
  {
    title: "Personally Verified",
    body: "Each companion is individually vetted before joining. We curate by character, intelligence, and presence.",
  },
  {
    title: "Refined Selection",
    body: "Quality over quantity. A small, exceptional roster ensures every encounter surpasses expectation.",
  },
];

export const FALLBACK: FeaturedModel[] = [
  {
    slug: "sophia",
    name: "Sophia",
    city: "Paris",
    languages: ["EN", "FR", "IT"],
    heroSrc:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=85&auto=format&fit=crop",
    heroAlt: "Sophia",
  },
  {
    slug: "isabella",
    name: "Isabella",
    city: "Milan",
    languages: ["EN", "IT", "ES"],
    heroSrc:
      "https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg?auto=compress&cs=tinysrgb&w=800&fit=crop",
    heroAlt: "Isabella",
  },
  {
    slug: "charlotte",
    name: "Charlotte",
    city: "London",
    languages: ["EN", "DE", "FR"],
    heroSrc:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=85&auto=format&fit=crop",
    heroAlt: "Charlotte",
  },
];
