import { model } from "@/lib/model";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata = {
  title: `Gallery — ${model.name}`,
};

export default function GalleryPage() {
  return (
    <div className="pt-24">
      {/* Page header */}
      <div className="section-pad pb-0">
        <div className="content-width">
          <p
            className="text-xs uppercase tracking-[0.25em] font-sans mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Gallery
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-fg font-light">
            {model.name}
          </h1>
        </div>
      </div>

      {/* Gallery */}
      <section className="section-pad">
        <div className="content-width">
          <GalleryGrid gallery={model.gallery} />
        </div>
      </section>
    </div>
  );
}
