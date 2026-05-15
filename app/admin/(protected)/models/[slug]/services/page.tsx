import { requireModelEdit } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { AdminPageShell } from "../AdminPageShell";
import { ServicesEditor } from "./ServicesEditor";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireModelEdit(slug);
  const model = await getModel(slug);
  return (
    <AdminPageShell title="Services" slug={slug}>
      <ServicesEditor model={model} />
    </AdminPageShell>
  );
}
