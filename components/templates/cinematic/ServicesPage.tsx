import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";
import type { ModelConfig } from "@/lib/types";
import { CinematicPageHeader } from "./PageHeader";
import { CinematicServices } from "./ServicesBlock";

const STEPS = [
  { step: "01", title: "Reach out",  text: "Send a message via WhatsApp or Telegram with your date, time, and what you have in mind." },
  { step: "02", title: "Screening",  text: "A brief screening is required for all bookings. This is standard and applies to everyone equally." },
  { step: "03", title: "Confirm",    text: "Once screening is complete, a deposit secures your booking. I'll confirm details and look forward to meeting you." },
];

export function CinematicServicesPage({ model }: { model: ModelConfig }) {
  return (
    <>
      {/* No photo for services header */}
      <CinematicPageHeader label="Services & rates" title="What I offer" />

      <CinematicServices model={model} />

      {/* How it works — dramatic dark cards matching CinematicServices style */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="content-width">
          <FadeIn>
            <p className="font-sans uppercase mb-10"
              style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}>
              How it works
            </p>
          </FadeIn>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-px"
            style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
          >
            {STEPS.map(({ step, title, text }, i) => (
              <FadeIn key={step} delay={i * 130}>
                <div className="flex flex-col p-8 md:p-10 h-full" style={{ backgroundColor: "var(--color-surface)" }}>
                  {/* Partial accent line at top */}
                  <div className="relative mb-8 h-px"
                    style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 12%, transparent)" }}>
                    <div className="absolute inset-y-0 left-0 w-8"
                      style={{ backgroundColor: "var(--color-accent)" }} />
                  </div>
                  <p
                    className="font-display font-normal leading-none select-none mb-6"
                    style={{
                      fontSize: "clamp(2rem, 3.5vw, 3rem)",
                      color: "color-mix(in srgb, var(--color-accent) 12%, transparent)",
                    }}
                  >
                    {step}
                  </p>
                  <h3 className="font-display italic font-normal text-fg mb-4 flex-1"
                    style={{ fontSize: "clamp(1.1rem, 1.7vw, 1.35rem)" }}>
                    {title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed mt-auto"
                    style={{ color: "var(--color-muted)", opacity: 0.5 }}>
                    {text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — centered dramatic */}
      <section className="section-pad">
        <div className="content-width max-w-lg mx-auto text-center">
          <FadeIn>
            <p className="font-sans uppercase mb-4"
              style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}>
              Ready?
            </p>
            <h2 className="font-display italic font-normal text-fg mb-8"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}>
              Have questions? Just ask.
            </h2>
            <p className="font-sans text-sm leading-relaxed mb-8"
              style={{ color: "var(--color-muted)", opacity: 0.6, maxWidth: "34rem", margin: "0 auto 2rem" }}>
              Reach out to check availability. I respond to genuine inquiries within 24 hours.
            </p>
            <div className="flex justify-center">
              <CTAButtons contact={model.contact} />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
