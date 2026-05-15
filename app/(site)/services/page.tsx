import { getModel, getModelSlug } from "@/lib/model";
import { TEMPLATES } from "@/components/templates/registry";

export async function generateMetadata() {
  const slug = await getModelSlug();
  if (!slug) return {};
  const model = await getModel(slug);
  return { title: `Services & Rates — ${model.name}` };
}

export default async function ServicesPage() {
  const slug = await getModelSlug();
  if (!slug) return null;
  const model = await getModel(slug);
  const Services = TEMPLATES[model.template].ServicesPageBlock;
  return <Services model={model} />;
}
