import { getModel, getModelSlug } from "@/lib/model";
import { TEMPLATES } from "@/components/templates/registry";

export async function generateMetadata() {
  const slug = await getModelSlug();
  if (!slug) return {};
  const model = await getModel(slug);
  return { title: `Book ${model.name}` };
}

export default async function ContactPage() {
  const slug = await getModelSlug();
  if (!slug) return null;
  const model = await getModel(slug);
  const Book = TEMPLATES[model.template].BookPageBlock;
  return <Book model={model} />;
}
