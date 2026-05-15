import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { StudioPageShell } from "../StudioPageShell";
import { FaqEditor } from "@/app/admin/(protected)/models/[slug]/faq/FaqEditor";

export default async function StudioFaqPage() {
  const user = await requireAdmin();
  if (user.role === "super_admin") redirect("/admin");
  const slug = user.modelSlug!;
  const model = await getModel(slug);
  return (
    <StudioPageShell title="FAQ">
      <FaqEditor model={model} />
    </StudioPageShell>
  );
}
