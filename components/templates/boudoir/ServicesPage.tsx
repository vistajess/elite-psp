import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";
import type { ModelConfig } from "@/lib/types";
import { BoudoirPageHeader } from "./PageHeader";
import { BoudoirServices } from "./ServicesBlock";

const STEPS = [
  { step: "01", title: "Reach out",  text: "Send a message via WhatsApp or Telegram with your date, time, and what you have in mind." },
  { step: "02", title: "Screening",  text: "A brief screening is required for all bookings. This is standard and applies to everyone equally." },
  { step: "03", title: "Confirm",    text: "Once screening is complete, a deposit secures your booking. I'll confirm details and look forward to meeting you." },
];

function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center gap-5 my-2">
      <div className="h-px flex-1 max-w-[100px]"
        style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 20%, transparent))" }} />
      <span style={{ color: "color-mix(in srgb, var(--color-accent) 30%, transparent)", fontSize: "8px" }}>◆</span>
      <div className="h-px flex-1 max-w-[100px]"
        style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 20%, transparent))" }} />
    </div>
  );
}

export function BoudoirServicesPage({ model }: { model: ModelConfig }) {
  return (
    <>
      <BoudoirPageHeader label="Services & rates" title="What I offer" />

      <BoudoirServices model={model} />

      {/* How it works — centered, soft, ornamental */}
      <section
        className="section-pad"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="content-width max-w-2xl mx-auto text-center">
          <FadeIn>
            <OrnamentalDivider />
            <p className="font-sans uppercase mt-8 mb-10"
              style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
              How it works
            </p>
          </FadeIn>

          <div className="space-y-0">
            {STEPS.map(({ step, title, text }, i) => (
              <FadeIn key={step} delay={i * 100}>
                <div className="py-8"
                  style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 10%, transparent)" }}>
                  <p className="font-display font-light leading-none select-none mb-3"
                    style={{ fontSize: "2rem", color: "color-mix(in srgb, var(--color-accent) 20%, transparent)" }}>
                    {step}
                  </p>
                  <h3 className="font-display italic font-light text-fg mb-3" style={{ fontSize: "1.35rem" }}>
                    {title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed mx-auto" style={{ maxWidth: "36rem", color: "var(--color-muted)", opacity: 0.65 }}>
                    {text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={STEPS.length * 100}>
            <OrnamentalDivider />
          </FadeIn>
        </div>
      </section>

      {/* CTA — centered ornamental */}
      <section className="section-pad text-center">
        <div className="content-width max-w-lg mx-auto">
          <FadeIn>
            <p className="font-sans uppercase mb-4"
              style={{ fontSize: "9px", letterSpacing: "0.55em", color: "color-mix(in srgb, var(--color-accent) 55%, transparent)" }}>
              Get in touch
            </p>
            <h2 className="font-display italic font-light text-fg mb-4"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}>
              Have questions? Just ask.
            </h2>
            <p className="font-sans text-sm leading-relaxed mb-8 mx-auto"
              style={{ maxWidth: "32rem", color: "var(--color-muted)", opacity: 0.65 }}>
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
