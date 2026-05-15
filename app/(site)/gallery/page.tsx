import { getModel, getModelSlug } from "@/lib/model";
import { TEMPLATES } from "@/components/templates/registry";

export async function generateMetadata() {
  const slug = await getModelSlug();
  if (!slug) return {};
  const model = await getModel(slug);
  return { title: `Gallery — ${model.name}` };
}

export default async function GalleryPage() {
  const slug = await getModelSlug();
  if (!slug) return null;
  const model = await getModel(slug);
  const Gallery = TEMPLATES[model.template].GalleryBlock;
  return <Gallery model={model} />;
}
