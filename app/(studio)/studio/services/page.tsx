import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { StudioPageShell } from "../StudioPageShell";
import { ServicesEditor } from "@/app/admin/(protected)/models/[slug]/services/ServicesEditor";

export default async function StudioServicesPage() {
  const user = await requireAdmin();
  if (user.role === "super_admin") redirect("/admin");
  const slug = user.modelSlug!;
  const model = await getModel(slug);
  return (
    <StudioPageShell title="Services">
      <ServicesEditor model={model} />
    </StudioPageShell>
  );
}
