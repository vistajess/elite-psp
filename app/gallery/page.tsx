import { model } from "@/lib/model";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHeader } from "@/components/PageHeader";

export const metadata = {
  title: `Gallery — ${model.name}`,
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader label="Gallery" title={model.name} />

      {/* Gallery */}
      <section className="section-pad">
        <div className="content-width">
          <GalleryGrid gallery={model.gallery} />
        </div>
      </section>
    </>
  );
}
