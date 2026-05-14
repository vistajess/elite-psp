import fs from "fs";
import path from "path";
import { model } from "@/lib/model";
import { Template } from "@/lib/types";
import { EditorialHome } from "@/components/templates/editorial/HomeTemplate";
import { MinimalHome } from "@/components/templates/minimal/HomeTemplate";
import { CinematicHome } from "@/components/templates/cinematic/HomeTemplate";
import { BoudoirHome } from "@/components/templates/boudoir/HomeTemplate";
import { CoutureHome } from "@/components/templates/couture/HomeTemplate";
import { NoirHome } from "@/components/templates/noir/HomeTemplate";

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
  const props = { model, bioExcerpt };

  switch (model.template) {
    case Template.minimal:
      return <MinimalHome {...props} />;
    case Template.cinematic:
      return <CinematicHome {...props} />;
    case Template.boudoir:
      return <BoudoirHome {...props} />;
    case Template.couture:
      return <CoutureHome {...props} />;
    case Template.noir:
      return <NoirHome {...props} />;
    default:
      return <EditorialHome {...props} />;
  }
}
