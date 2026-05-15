import { getModel, getModelSlug } from "@/lib/model";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHeader } from "@/components/PageHeader";

export async function generateMetadata() {
  const slug = await getModelSlug();
  if (!slug) return {};
  const model = await getModel(slug);
  return { title: `Gallery — ${model.name}` };
}

export default async function GalleryPage() {
  const slug = await getModelSlug();
  if (!slug) return null;
  const model = await getModel(slug);

  return (
    <>
      <PageHeader label="Gallery" title={model.name} />

      {/* Meta bar */}
      <div className="content-width">
        <div
          className="flex items-center justify-between py-5"
          style={{
            borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 18%, transparent)",
          }}
        >
          <p
            className="font-sans uppercase text-muted"
            style={{ fontSize: "9px", letterSpacing: "0.3em" }}
          >
            Selected Works
          </p>
          <p
            className="font-sans uppercase text-muted"
            style={{ fontSize: "9px", letterSpacing: "0.3em" }}
          >
            {model.gallery.length} Photos
          </p>
        </div>
      </div>

      <section style={{ paddingTop: "2.5rem", paddingBottom: "var(--spacing-section)" }}>
        <div className="content-width">
          <GalleryGrid gallery={model.gallery} />
        </div>
      </section>
    </>
  );
}
