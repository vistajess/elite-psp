import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getAdminGallery } from "@/lib/model";
import { StudioPageShell } from "../StudioPageShell";
import { GalleryEditor } from "@/app/admin/(protected)/models/[slug]/gallery/GalleryEditor";

export default async function StudioGalleryPage() {
  const user = await requireAdmin();
  if (user.role === "super_admin") redirect("/admin");
  const slug = user.modelSlug!;
  const gallery = await getAdminGallery(slug);
  return (
    <StudioPageShell title="Gallery">
      <GalleryEditor slug={slug} initialGallery={gallery} />
    </StudioPageShell>
  );
}
