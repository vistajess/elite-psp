import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";
import type { ModelConfig } from "@/lib/types";
import { CouturePageHeader } from "./PageHeader";
import { CoutureServices } from "./ServicesBlock";

const STEPS = [
  { step: "01", title: "Reach out",  text: "Send a message via WhatsApp or Telegram with your date, time, and what you have in mind." },
  { step: "02", title: "Screening",  text: "A brief screening is required for all bookings. This is standard and applies to everyone equally." },
  { step: "03", title: "Confirm",    text: "Once screening is complete, a deposit secures your booking. I'll confirm details and look forward to meeting you." },
];

export function CoutureServicesPage({ model }: { model: ModelConfig }) {
  const px = "max(1.5rem, calc(50vw - 600px))";

  return (
    <>
      <CouturePageHeader label="Services & rates" title="What I offer" />

      <CoutureServices model={model} />

      {/* How it works — alternating band rows matching service band style */}
      <section>
        <FadeIn>
          <div
            className="flex items-baseline justify-between py-5"
            style={{
              paddingLeft: px,
              paddingRight: px,
              borderTop: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
              borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)",
            }}
          >
            <p className="font-sans uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.55em", color: "color-mix(in srgb, var(--color-accent) 38%, transparent)" }}>
              Process
            </p>
          </div>
        </FadeIn>

        {STEPS.map(({ step, title, text }, i) => (
          <FadeIn key={step} delay={i * 110}>
            <div
              className="flex items-start gap-8 md:gap-16"
              style={{
                paddingLeft: px,
                paddingRight: px,
                paddingTop: "clamp(1.5rem, 3vw, 2.5rem)",
                paddingBottom: "clamp(1.5rem, 3vw, 2.5rem)",
                backgroundColor: i % 2 === 0 ? "var(--color-canvas)" : "var(--color-surface)",
                borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)",
              }}
            >
              <span
                className="font-display font-light leading-none select-none shrink-0"
                style={{
                  fontSize: "clamp(2.5rem, 5.5vw, 5rem)",
                  color: "color-mix(in srgb, var(--color-accent) 10%, transparent)",
                  letterSpacing: "-0.04em",
                  lineHeight: 0.88,
                  width: "clamp(3.5rem, 7vw, 6.5rem)",
                }}
              >
                {step}
              </span>
              <div className="flex-1 pt-1">
                <h3 className="font-display font-light text-fg mb-2"
                  style={{ fontSize: "clamp(1.2rem, 2.5vw, 2rem)", letterSpacing: "-0.02em" }}>
                  {title}
                </h3>
                <p className="font-sans text-sm leading-relaxed hidden md:block"
                  style={{ color: "var(--color-muted)", opacity: 0.55, maxWidth: "48rem" }}>
                  {text}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </section>

      {/* CTA — edge-to-edge flex row matching Couture header style */}
      <section
        style={{
          paddingLeft: px,
          paddingRight: px,
          paddingTop: "var(--spacing-section)",
          paddingBottom: "var(--spacing-section)",
          borderTop: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
        }}
      >
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <p className="font-sans uppercase mb-5"
                style={{ fontSize: "9px", letterSpacing: "0.6em", color: "color-mix(in srgb, var(--color-accent) 38%, transparent)" }}>
                Enquiries
              </p>
              <h2 className="font-display font-light text-fg leading-none"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.03em" }}>
                Have questions? Just ask.
              </h2>
            </div>
            <div className="flex-shrink-0">
              <CTAButtons contact={model.contact} />
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
