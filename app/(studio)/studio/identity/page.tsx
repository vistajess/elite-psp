import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { StudioPageShell } from "../StudioPageShell";
import { IdentityForm } from "@/app/admin/(protected)/models/[slug]/identity/IdentityForm";

export default async function StudioIdentityPage() {
  const user = await requireAdmin();
  if (user.role === "super_admin") redirect("/admin");
  const slug = user.modelSlug!;
  const model = await getModel(slug);
  return (
    <StudioPageShell title="Identity">
      <IdentityForm model={model} />
    </StudioPageShell>
  );
}
