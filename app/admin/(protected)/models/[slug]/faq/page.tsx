import { requireModelEdit } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { AdminPageShell } from "../AdminPageShell";
import { FaqEditor } from "./FaqEditor";

export default async function FaqPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireModelEdit(slug);
  const model = await getModel(slug);
  return (
    <AdminPageShell title="FAQ" slug={slug}>
      <FaqEditor model={model} />
    </AdminPageShell>
  );
}
