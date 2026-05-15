import { requireModelEdit } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { AdminPageShell } from "../AdminPageShell";
import { TestimonialsEditor } from "./TestimonialsEditor";

export default async function TestimonialsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireModelEdit(slug);
  const model = await getModel(slug);
  return (
    <AdminPageShell title="Testimonials" slug={slug}>
      <TestimonialsEditor model={model} />
    </AdminPageShell>
  );
}
