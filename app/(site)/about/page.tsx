import { getModel, getModelSlug } from "@/lib/model";
import { renderBioHtml } from "@/lib/bio";
import { TEMPLATES } from "@/components/templates/registry";

export async function generateMetadata() {
  const slug = await getModelSlug();
  if (!slug) return {};
  const model = await getModel(slug);
  return { title: `About ${model.name}` };
}

export default async function AboutPage() {
  const slug = await getModelSlug();
  if (!slug) return null;
  const model = await getModel(slug);
  const bioHtml = renderBioHtml(model.bioJson);
  const About = TEMPLATES[model.template].AboutBlock;
  return <About model={model} bioHtml={bioHtml} />;
}
