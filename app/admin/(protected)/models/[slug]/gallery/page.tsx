import { requireModelEdit } from "@/lib/auth";
import { getAdminGallery } from "@/lib/model";
import { AdminPageShell } from "../AdminPageShell";
import { GalleryEditor } from "./GalleryEditor";

export default async function GalleryAdminPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireModelEdit(slug);
  const gallery = await getAdminGallery(slug);
  return (
    <AdminPageShell title="Gallery" slug={slug}>
      <GalleryEditor slug={slug} initialGallery={gallery} />
    </AdminPageShell>
  );
}
