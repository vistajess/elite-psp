import type { ModelConfig } from "@/lib/types";
import { Theme, Template } from "@/lib/types";

export const config: ModelConfig = {
  slug: "mae",
  name: "Mae",
  age: 26,
  city: "Taguig City, Philippines",
  languages: ["English", "Portuguese", "French"],
  tagline: "Quiet evenings, considered company.",
  theme: Theme.frost,
  template: Template.boudoir,
  availability: "Weekends & weekday evenings",

  // PLACEHOLDER IMAGES — replace with real photos in /public/models/mae/
  // when ready. See docs/CONTENT-CHECKLIST.md for photo specs.
  hero: {
    src: "https://images.unsplash.com/photo-1583391265517-35bbdad01209?fit=crop&crop=face,top",
    alt: "Mae",
  },

  gallery: [
    { src: "https://images.unsplash.com/photo-1696489283182-0446be970e40?fit=crop&crop=face,top", alt: "" },
    { src: "https://images.unsplash.com/photo-1697045412584-ec9b2b522bf2?fit=crop&crop=face,top", alt: "" },
    { src: "https://images.unsplash.com/photo-1696659958441-fd72cc30db89?fit=crop&crop=face,top", alt: "" },
    { src: "https://images.unsplash.com/photo-1642263039799-7515d7143225?fit=crop&crop=face,top", alt: "" },
    { src: "https://images.unsplash.com/photo-1721003080966-423d4017d09d?fit=crop&crop=face,top", alt: "" },
    { src: "https://images.unsplash.com/photo-1660152988640-99bcdecf2bc5?fit=crop&crop=face,top", alt: "" },
    { src: "https://images.unsplash.com/photo-1598232728426-ff9da1997b3a?fit=crop&crop=face,top", alt: "" },
    { src: "https://images.unsplash.com/photo-1732616223379-d2d64b606def?fit=crop&crop=face,top", alt: "" },
    { src: "https://images.unsplash.com/photo-1706099347777-002ab5e8190c?fit=crop&crop=face,top", alt: "" },
    { src: "https://images.unsplash.com/photo-1612782809364-17727da6669c?fit=crop&crop=face,top", alt: "" },
  ],

  services: [
    {
      title: "Dinner & social evenings",
      description:
        "A companion for dinner, drinks, and the kind of conversation that makes an evening worth remembering.",
      from: 400,
      currency: "EUR",
      unit: "2 hours",
    },
    {
      title: "Event & gala plus-one",
      description:
        "Art openings, private dinners, corporate events, galas — arriving together and making the most of the evening.",
      from: 800,
      currency: "EUR",
      unit: "evening",
    },
    {
      title: "Travel companionship",
      description:
        "A companion for city breaks, weekend trips, or longer travel. Logistics, conversation, and good company throughout.",
      from: 2500,
      currency: "EUR",
      unit: "day",
    },
  ],

  notOffered: [
    "Sexual services of any kind",
    "Unscreened or same-day bookings",
    "Bookings without ID verification",
    "Negotiations or discussions beyond what is listed here",
  ],

  contact: {
    whatsapp: "+351900000000", // replace with real number
    telegram: "maecompanion",  // replace with real handle
  },

  faq: [
    {
      q: "How do bookings work?",
      a: "Send a message via WhatsApp or Telegram with your preferred date, time, and what you have in mind. I respond to genuine inquiries within 24 hours. I don't accept same-day or last-minute bookings — 48 to 72 hours' notice is the minimum.",
    },
    {
      q: "Is screening required?",
      a: "Yes, always. All bookings require ID verification before confirmation. This is a firm standard I apply to everyone equally — it protects us both and reflects the level of discretion I take seriously. The process is straightforward and handled with complete confidentiality.",
    },
    {
      q: "What should I expect?",
      a: "Good conversation, genuine presence, and someone who's prepared for wherever we're going. I show up as a companion — curious, warm, and fully present. I'm there to enjoy the evening with you, not to perform it.",
    },
    {
      q: "Do you require a deposit?",
      a: "Yes. A 30% deposit is required to confirm any booking. This secures your date and covers preparation time. Deposits are non-refundable for cancellations within 48 hours of the booking.",
    },
    {
      q: "What is your cancellation policy?",
      a: "Cancellations made more than 48 hours in advance will have the deposit returned as credit toward a future booking. Cancellations within 48 hours forfeit the deposit. No-shows are charged the full rate.",
    },
    {
      q: "What don't you offer?",
      a: "I don't offer sexual services, and I never will. My services are social companionship — thoughtful, present, and clearly defined. Please don't make enquiries about anything outside what's listed. It will end the conversation.",
    },
    {
      q: "Are you discreet?",
      a: "Entirely. I don't discuss clients, bookings, or anything related to my work with anyone. Your details are never shared. I ask for the same discretion in return.",
    },
    {
      q: "Where are you based and do you travel?",
      a: "Lisbon is my home. I travel regularly within Europe, and travel companionship is available with sufficient advance notice and appropriate arrangements. Get in touch to discuss.",
    },
  ],

  testimonials: [
    {
      firstName: "J.",
      city: "Paris",
      quote:
        "The most effortless evening I've spent in years. Mae has a way of making you feel like the room is smaller than it is — in the very best sense.",
    },
    {
      firstName: "D.",
      city: "London",
      quote:
        "I was sceptical about meeting someone this way. She was composed, warm, and genuinely interesting. I've already made a second booking.",
    },
    {
      firstName: "R.",
      city: "Porto",
      quote:
        "Exactly as described — no surprises, no ambiguity. A wonderful companion for a gallery dinner I was dreading attending alone.",
    },
  ],

  seo: {
    title: "Mae — Companion in Lisbon",
    description:
      "Social companionship for dinners, events, and travel in Lisbon and across Europe. 18+, ID-verified, by appointment.",
    ogImage: "https://images.unsplash.com/photo-1644313720910-9a2520bbd28f?w=1200&h=630&fit=crop",
  },
};
