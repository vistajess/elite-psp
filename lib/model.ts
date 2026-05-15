import { unstable_cache, revalidateTag } from "next/cache";
import { headers } from "next/headers";
import { ModelConfigSchema, type ModelConfig } from "./types";
import { createSupabaseServiceClient } from "./supabase-server";

type DbPhoto = { path: string; alt: string };
type DbGalleryItem = { path: string; alt: string; order: number };

async function resolveUrl(
  supabase: ReturnType<typeof createSupabaseServiceClient>,
  pathOrUrl: string
): Promise<string> {
  if (!pathOrUrl) return "";
  // Already a full URL (legacy Unsplash placeholders or absolute URLs)
  if (pathOrUrl.startsWith("http")) return pathOrUrl;
  // Storage path — generate a 1-year signed URL
  const { data } = await supabase.storage
    .from("model-media")
    .createSignedUrl(pathOrUrl, 60 * 60 * 24 * 365);
  return data?.signedUrl ?? "";
}

async function fetchModelFromDb(slug: string): Promise<ModelConfig> {
  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("models")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !data) {
    throw new Error(`Model '${slug}' not found in database`);
  }

  const hero = data.hero as DbPhoto;
  const gallery = (data.gallery as DbGalleryItem[]).sort(
    (a, b) => a.order - b.order
  );

  const heroSrc = await resolveUrl(supabase, hero.path);
  const gallerySrcs = await Promise.all(
    gallery.map((g) => resolveUrl(supabase, g.path))
  );

  const seo = data.seo as { title: string; description: string; ogImagePath?: string; ogImage?: string };
  const ogImage = seo.ogImagePath
    ? await resolveUrl(supabase, seo.ogImagePath)
    : seo.ogImage ?? undefined;

  const raw = {
    slug: data.slug,
    name: data.name,
    age: data.age,
    city: data.city,
    tagline: data.tagline,
    availability: data.availability,
    languages: data.languages as string[],
    theme: data.theme,
    template: data.template,
    accentHex: data.accent_hex ?? undefined,
    hero: { src: heroSrc, alt: hero.alt },
    gallery: gallery.map((g, i) => ({ src: gallerySrcs[i], alt: g.alt })),
    services: data.services,
    notOffered: data.not_offered as string[],
    contact: data.contact,
    faq: data.faq,
    testimonials: data.testimonials ?? undefined,
    seo: { title: seo.title, description: seo.description, ogImage },
    bioJson: data.bio_json ?? undefined,
  };

  return ModelConfigSchema.parse(raw);
}

export async function getModel(slug: string): Promise<ModelConfig> {
  return unstable_cache(
    () => fetchModelFromDb(slug),
    ["model", slug],
    { tags: [`model:${slug}`] }
  )();
}

export interface AdminGalleryItem {
  path: string;
  alt: string;
  order: number;
  src: string;
}

export async function getAdminGallery(slug: string): Promise<AdminGalleryItem[]> {
  const supabase = createSupabaseServiceClient();
  const { data } = await supabase.from("models").select("gallery").eq("slug", slug).single();
  if (!data) return [];
  const items = (data.gallery as DbGalleryItem[]).sort((a, b) => a.order - b.order);
  const srcs = await Promise.all(items.map((g) => resolveUrl(supabase, g.path)));
  return items.map((g, i) => ({ ...g, src: srcs[i] }));
}

export async function getModelSlug(): Promise<string | null> {
  const h = await headers();
  return h.get("x-model-slug");
}

export interface FeaturedModel {
  slug: string;
  name: string;
  city: string;
  languages: string[];
  heroSrc: string;
  heroAlt: string;
}

async function fetchFeaturedModelsFromDb(limit: number): Promise<FeaturedModel[]> {
  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("models")
    .select("slug, name, city, languages, hero")
    .limit(limit);

  if (error || !data) return [];

  return Promise.all(
    data.map(async (row) => {
      const hero = row.hero as DbPhoto;
      const heroSrc = await resolveUrl(supabase, hero?.path ?? "");
      return {
        slug: row.slug as string,
        name: row.name as string,
        city: row.city as string,
        languages: (row.languages as string[]) ?? [],
        heroSrc,
        heroAlt: (hero?.alt as string) || (row.name as string),
      };
    })
  );
}

export async function getFeaturedModels(limit = 3): Promise<FeaturedModel[]> {
  try {
    return unstable_cache(
      () => fetchFeaturedModelsFromDb(limit),
      ["featured-models", String(limit)],
      { tags: ["featured-models"] }
    )();
  } catch {
    return [];
  }
}

export { revalidateTag };
