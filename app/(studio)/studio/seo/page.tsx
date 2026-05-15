import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { StudioPageShell } from "../StudioPageShell";
import { SeoForm } from "@/app/admin/(protected)/models/[slug]/seo/SeoForm";

export default async function StudioSeoPage() {
  const user = await requireAdmin();
  if (user.role === "super_admin") redirect("/admin");
  const slug = user.modelSlug!;
  const model = await getModel(slug);
  return (
    <StudioPageShell title="SEO">
      <SeoForm model={model} />
    </StudioPageShell>
  );
}
