import { model } from "@/lib/model";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTAButtons } from "@/components/CTAButtons";

export const metadata = {
  title: `FAQ — ${model.name}`,
};

export default function FAQPage() {
  return (
    <div className="pt-24">
      {/* Page header */}
      <div className="section-pad pb-0">
        <div className="content-width">
          <p
            className="text-xs uppercase tracking-[0.25em] font-sans mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            FAQ
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-fg font-light mb-4">
            Common questions
          </h1>
          <p className="text-muted max-w-xl leading-relaxed">
            If your question isn&apos;t answered here, feel free to ask
            directly.
          </p>
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="section-pad">
        <div className="content-width max-w-3xl">
          <FAQAccordion items={model.faq} />
        </div>
      </section>

      {/* CTA */}
      <section
        className="section-pad border-t"
        style={{
          borderColor:
            "color-mix(in srgb, var(--color-accent) 12%, transparent)",
        }}
      >
        <div className="content-width max-w-lg">
          <p className="text-muted mb-6 leading-relaxed">
            Still have a question? Reach out directly — I typically respond
            within 24 hours.
          </p>
          <CTAButtons contact={model.contact} size="sm" />
        </div>
      </section>
    </div>
  );
}
