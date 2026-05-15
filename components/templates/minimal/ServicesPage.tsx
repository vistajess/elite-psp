import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";
import type { ModelConfig } from "@/lib/types";
import { MinimalPageHeader } from "./PageHeader";
import { MinimalServices } from "./ServicesBlock";

const STEPS = [
  { step: "01", title: "Reach out",  text: "Send a message via WhatsApp or Telegram with your date, time, and what you have in mind." },
  { step: "02", title: "Screening",  text: "A brief screening is required for all bookings. This is standard and applies to everyone equally." },
  { step: "03", title: "Confirm",    text: "Once screening is complete, a deposit secures your booking. I'll confirm details and look forward to meeting you." },
];

export function MinimalServicesPage({ model }: { model: ModelConfig }) {
  return (
    <>
      <MinimalPageHeader label="Services & rates" title="What I offer" />

      <MinimalServices model={model} />

      {/* How it works — clean 3-col typographic table */}
      <section className="section-pad"
        style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)" }}>
        <div className="content-width">
          <FadeIn>
            <div className="flex items-baseline justify-between pb-5 mb-2"
              style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 10%, transparent)" }}>
              <p className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "color-mix(in srgb, var(--color-accent) 50%, transparent)" }}>
                Process
              </p>
            </div>
          </FadeIn>

          {STEPS.map(({ step, title, text }, i) => (
            <FadeIn key={step} delay={i * 80}>
              <div
                className="grid items-start gap-6 md:gap-16 py-10"
                style={{
                  gridTemplateColumns: "2.5rem 1fr 2fr",
                  borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)",
                }}
              >
                <p className="font-sans tabular-nums leading-none"
                  style={{ fontSize: "10px", letterSpacing: "0.4em", color: "color-mix(in srgb, var(--color-accent) 35%, transparent)" }}>
                  {step}
                </p>
                <p className="font-display font-light text-fg" style={{ fontSize: "clamp(1rem, 1.6vw, 1.3rem)", letterSpacing: "-0.01em" }}>
                  {title}
                </p>
                <p className="font-sans text-sm leading-relaxed hidden md:block"
                  style={{ color: "var(--color-muted)", opacity: 0.55 }}>
                  {text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA — monumental type */}
      <section className="section-pad">
        <div className="content-width">
          <FadeIn>
            <h2
              className="font-display font-light text-fg mb-10"
              style={{
                fontSize: "clamp(2.5rem, 8vw, 6.5rem)",
                letterSpacing: "-0.025em",
                lineHeight: 1,
              }}
            >
              Have questions?<br />Just ask.
            </h2>
            <CTAButtons contact={model.contact} size="lg" />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
