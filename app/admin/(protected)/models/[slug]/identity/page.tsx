import { requireModelEdit } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { AdminPageShell } from "../AdminPageShell";
import { IdentityForm } from "./IdentityForm";

export default async function IdentityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireModelEdit(slug);
  const model = await getModel(slug);
  return (
    <AdminPageShell title="Identity" slug={slug}>
      <IdentityForm model={model} />
    </AdminPageShell>
  );
}
