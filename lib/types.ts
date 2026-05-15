import { z } from "zod";

const PhotoSchema = z.object({
  src: z.string(),
  alt: z.string(),
});

const ServiceSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  from: z.number(),
  currency: z.string().default("EUR"),
  unit: z.string(),
});

const FAQItemSchema = z.object({
  q: z.string(),
  a: z.string(),
});

const TestimonialSchema = z.object({
  firstName: z.string(),
  city: z.string(),
  quote: z.string(),
});

export enum Theme {
  champagne = "champagne",
  petal     = "petal",
  frost     = "frost",
  ember     = "ember",
  sage      = "sage",
}

export enum Template {
  editorial  = "editorial",
  minimal    = "minimal",
  cinematic  = "cinematic",
  boudoir    = "boudoir",
  couture    = "couture",
  noir       = "noir",
}

export const ModelConfigSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  age: z.number().int().min(18),
  city: z.string().min(1),
  languages: z.array(z.string()).min(1),
  tagline: z.string().min(1),
  theme:    z.nativeEnum(Theme).default(Theme.champagne),
  template: z.nativeEnum(Template).default(Template.editorial),
  accentHex: z.string().optional(),
  availability: z.string(),
  hero: PhotoSchema,
  gallery: z.array(PhotoSchema).min(1).max(20),
  services: z.array(ServiceSchema).min(1),
  notOffered: z.array(z.string()),
  contact: z
    .object({
      whatsapp: z.string().optional(),
      telegram: z.string().optional(),
    })
    .refine((c) => c.whatsapp || c.telegram, {
      message: "At least one of whatsapp or telegram must be provided",
    }),
  faq: z.array(FAQItemSchema).min(1),
  testimonials: z.array(TestimonialSchema).optional(),
  seo: z.object({
    title: z.string(),
    description: z.string().max(160),
    ogImage: z.string().optional(),
  }),
  // Tiptap ProseMirror doc — present on model data from DB, absent on legacy file-based config
  bioJson: z.unknown().optional(),
});

export type ModelConfig = z.infer<typeof ModelConfigSchema>;
export type Service = z.infer<typeof ServiceSchema>;
export type FAQItem = z.infer<typeof FAQItemSchema>;
export type Testimonial = z.infer<typeof TestimonialSchema>;
