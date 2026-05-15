import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { StudioPageShell } from "../StudioPageShell";
import { BioEditor } from "@/app/admin/(protected)/models/[slug]/about/BioEditor";

export default async function StudioAboutPage() {
  const user = await requireAdmin();
  if (user.role === "super_admin") redirect("/admin");
  const slug = user.modelSlug!;
  const model = await getModel(slug);
  return (
    <StudioPageShell title="About / Bio">
      <BioEditor slug={slug} bioJson={model.bioJson ?? null} />
    </StudioPageShell>
  );
}
