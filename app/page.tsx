import fs from "fs";
import path from "path";
import { model } from "@/lib/model";
import { TEMPLATES } from "@/components/templates/registry";

function getBioExcerpt(slug: string): string {
  try {
    const src = fs.readFileSync(
      path.join(process.cwd(), "content", slug, "bio.mdx"),
      "utf-8"
    );
    return (
      src
        .split("\n")
        .filter((l) => l.trim() && !l.startsWith("#") && l.trim() !== "---")
        .at(0) ?? ""
    );
  } catch {
    return "";
  }
}

export default function HomePage() {
  const bioExcerpt = getBioExcerpt(model.slug);
  const Home = TEMPLATES[model.template].Home;
  return <Home model={model} bioExcerpt={bioExcerpt} />;
}
