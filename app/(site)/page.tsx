import { getModel, getModelSlug, getFeaturedModels } from "@/lib/model";
import { TEMPLATES } from "@/components/templates/registry";
import { renderBioHtml } from "@/lib/bio";
import { MarketingHome } from "@/components/marketing/MarketingHome";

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
  if (!slug) {
    const companions = await getFeaturedModels(3);
    return <MarketingHome companions={companions} />;
  }
  const model = await getModel(slug);
  const bioExcerpt = getBioExcerpt(model.bioJson);
  const Home = TEMPLATES[model.template].Home;
  return <Home model={model} bioExcerpt={bioExcerpt} />;
}
