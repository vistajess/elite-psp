import { getModel, getModelSlug } from "@/lib/model";
import { TEMPLATES } from "@/components/templates/registry";
import { renderBioHtml } from "@/lib/bio";

function getBioExcerpt(bioJson: unknown): string {
  if (!bioJson) return "";
  try {
    const doc = bioJson as { content?: { content?: { text?: string }[] }[] };
    const firstPara = doc.content?.find((n) => n.content);
    return firstPara?.content?.map((t) => t.text ?? "").join("") ?? "";
  } catch {
    return "";
  }
}

export default async function HomePage() {
  const slug = await getModelSlug();
  if (!slug) return null;
  const model = await getModel(slug);
  const bioExcerpt = getBioExcerpt(model.bioJson);
  const Home = TEMPLATES[model.template].Home;
  return <Home model={model} bioExcerpt={bioExcerpt} />;
}
