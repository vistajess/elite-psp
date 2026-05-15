import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { StudioPageShell } from "../StudioPageShell";
import { TestimonialsEditor } from "@/app/admin/(protected)/models/[slug]/testimonials/TestimonialsEditor";

export default async function StudioTestimonialsPage() {
  const user = await requireAdmin();
  if (user.role === "super_admin") redirect("/admin");
  const slug = user.modelSlug!;
  const model = await getModel(slug);
  return (
    <StudioPageShell title="Testimonials">
      <TestimonialsEditor model={model} />
    </StudioPageShell>
  );
}
