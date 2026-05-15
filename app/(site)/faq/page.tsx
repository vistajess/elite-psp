import { getModel, getModelSlug } from "@/lib/model";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTAButtons } from "@/components/CTAButtons";
import { PageHeader } from "@/components/PageHeader";

export async function generateMetadata() {
  const slug = await getModelSlug();
  if (!slug) return {};
  const model = await getModel(slug);
  return { title: `FAQ — ${model.name}` };
}

export default async function FAQPage() {
  const slug = await getModelSlug();
  if (!slug) return null;
  const model = await getModel(slug);

  return (
    <>
      <PageHeader label="FAQ" title="Common questions" />
      <section className="section-pad">
        <div className="content-width max-w-3xl">
          <FAQAccordion items={model.faq} />
        </div>
      </section>
      <section className="section-pad border-t" style={{ borderColor: "color-mix(in srgb, var(--color-accent) 12%, transparent)" }}>
        <div className="content-width max-w-lg">
          <p className="text-muted mb-6 leading-relaxed">
            Still have a question? Reach out directly — I typically respond within 24 hours.
          </p>
          <CTAButtons contact={model.contact} size="sm" />
        </div>
      </section>
    </>
  );
}
