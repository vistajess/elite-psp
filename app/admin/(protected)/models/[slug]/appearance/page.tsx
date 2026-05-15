import { requireModelEdit } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { AdminPageShell } from "../AdminPageShell";
import { AppearanceForm } from "./AppearanceForm";

export default async function AppearancePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireModelEdit(slug);
  const model = await getModel(slug);
  return (
    <AdminPageShell title="Appearance" slug={slug}>
      <AppearanceForm model={model} />
    </AdminPageShell>
  );
}
