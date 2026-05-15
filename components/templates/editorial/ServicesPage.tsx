import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";
import type { ModelConfig } from "@/lib/types";
import { EditorialPageHeader } from "./PageHeader";
import { EditorialServices } from "./ServicesBlock";

const STEPS = [
  { step: "01", title: "Reach out",  text: "Send a message via WhatsApp or Telegram with your date, time, and what you have in mind." },
  { step: "02", title: "Screening",  text: "A brief screening is required for all bookings. This is standard and applies to everyone equally." },
  { step: "03", title: "Confirm",    text: "Once screening is complete, a deposit secures your booking. I'll confirm details and look forward to meeting you." },
];

export function EditorialServicesPage({ model }: { model: ModelConfig }) {
  return (
    <>
      <EditorialPageHeader label="Services & rates" title="What I offer" />

      <EditorialServices model={model} />

      {/* How it works — gap-px editorial grid */}
      <section
        className="section-pad border-t"
        style={{ borderColor: "color-mix(in srgb, var(--color-accent) 10%, transparent)" }}
      >
        <div className="content-width">
          <FadeIn>
            <p className="font-sans uppercase mb-10"
              style={{ fontSize: "9px", letterSpacing: "0.32em", color: "var(--color-accent)" }}>
              How it works
            </p>
          </FadeIn>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-px"
            style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
          >
            {STEPS.map(({ step, title, text }, i) => (
              <FadeIn key={step} delay={i * 100}>
                <div className="p-8 md:p-10" style={{ backgroundColor: "var(--color-canvas)" }}>
                  <p
                    className="font-display font-light leading-none mb-6 select-none"
                    style={{
                      fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
                      color: "color-mix(in srgb, var(--color-accent) 12%, transparent)",
                    }}
                  >
                    {step}
                  </p>
                  <h3 className="font-display font-normal text-fg mb-3" style={{ fontSize: "1.2rem" }}>
                    {title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed" style={{ color: "var(--color-muted)", opacity: 0.7 }}>
                    {text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — surface bg, editorial headline */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="content-width max-w-2xl">
          <FadeIn>
            <p className="font-sans uppercase mb-4"
              style={{ fontSize: "9px", letterSpacing: "0.32em", color: "var(--color-accent)" }}>
              Get in touch
            </p>
            <h2 className="font-display font-light text-fg mb-6"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              Have questions? Just ask.
            </h2>
            <p className="font-sans text-muted leading-relaxed mb-8"
              style={{ fontSize: "0.9375rem", maxWidth: "36rem", opacity: 0.7 }}>
              Reach out to check availability. I respond to genuine inquiries within 24 hours.
            </p>
            <CTAButtons contact={model.contact} />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
