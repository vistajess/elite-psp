import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { StudioPageShell } from "../StudioPageShell";
import { BookForm } from "@/app/admin/(protected)/models/[slug]/book/BookForm";

export default async function StudioBookPage() {
  const user = await requireAdmin();
  if (user.role === "super_admin") redirect("/admin");
  const slug = user.modelSlug!;
  const model = await getModel(slug);
  return (
    <StudioPageShell title="Book page">
      <BookForm model={model} />
    </StudioPageShell>
  );
}
