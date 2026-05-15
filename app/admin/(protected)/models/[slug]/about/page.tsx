import { requireModelEdit } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { AdminPageShell } from "../AdminPageShell";
import { BioEditor } from "./BioEditor";

export default async function AboutAdminPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireModelEdit(slug);
  const model = await getModel(slug);
  return (
    <AdminPageShell title="About / Bio" slug={slug}>
      <BioEditor slug={model.slug} bioJson={model.bioJson ?? null} />
    </AdminPageShell>
  );
}
