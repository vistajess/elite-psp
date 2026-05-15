import Image from "next/image";
import { getModel, getModelSlug } from "@/lib/model";
import { renderBioHtml } from "@/lib/bio";
import { BioRenderer } from "@/components/BioRenderer";
import { CTAButtons } from "@/components/CTAButtons";
import { PageHeader } from "@/components/PageHeader";

export async function generateMetadata() {
  const slug = await getModelSlug();
  if (!slug) return {};
  const model = await getModel(slug);
  return { title: `About ${model.name}` };
}

export default async function AboutPage() {
  const slug = await getModelSlug();
  if (!slug) return null;
  const model = await getModel(slug);
  const bioHtml = renderBioHtml(model.bioJson);

  return (
    <>
      <PageHeader label="About me" title={model.name} photo={model.gallery[0]} />

      <section className="section-pad">
        <div className="content-width">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            {model.gallery[0] && (
              <div className="relative min-h-[55vw] md:h-150 overflow-hidden">
                <Image
                  src={model.gallery[0].src}
                  alt={model.gallery[0].alt || model.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            )}
            <div className="flex flex-col justify-center">
              <div className="prose-dark">
                <BioRenderer html={bioHtml} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section-pad border-t"
        style={{ borderColor: "color-mix(in srgb, var(--color-accent) 12%, transparent)" }}
      >
        <div className="content-width">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Based in",  value: model.city },
              { label: "Age",       value: model.age },
              { label: "Languages", value: model.languages.join(", ") },
              { label: "Available", value: model.availability },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-xs uppercase tracking-[0.2em] font-sans mb-2" style={{ color: "var(--color-accent)" }}>
                  {label}
                </p>
                <p className="text-fg font-display text-lg">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad text-center">
        <div className="content-width max-w-lg mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-fg font-light mb-4">Interested?</h2>
          <p className="text-muted mb-8 leading-relaxed">
            Reach out to check availability. I respond to genuine inquiries within 24 hours.
          </p>
          <div className="flex justify-center">
            <CTAButtons contact={model.contact} />
          </div>
        </div>
      </section>
    </>
  );
}
