import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { StudioPageShell } from "../StudioPageShell";
import { AppearanceForm } from "@/app/admin/(protected)/models/[slug]/appearance/AppearanceForm";

export default async function StudioAppearancePage() {
  const user = await requireAdmin();
  if (user.role === "super_admin") redirect("/admin");
  const slug = user.modelSlug!;
  const model = await getModel(slug);
  return (
    <StudioPageShell title="Appearance">
      <AppearanceForm model={model} />
    </StudioPageShell>
  );
}
