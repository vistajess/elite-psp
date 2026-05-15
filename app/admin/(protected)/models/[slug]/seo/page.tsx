import { requireModelEdit } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { AdminPageShell } from "../AdminPageShell";
import { SeoForm } from "./SeoForm";

export default async function SeoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireModelEdit(slug);
  const model = await getModel(slug);
  return (
    <AdminPageShell title="SEO" slug={slug}>
      <SeoForm model={model} />
    </AdminPageShell>
  );
}
