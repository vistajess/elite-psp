import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";
import type { ModelConfig } from "@/lib/types";
import { ROMAN } from "../shared";
import { NoirPageHeader } from "./PageHeader";
import { NoirServices } from "./ServicesBlock";

const STEPS = [
  { title: "Reach out",  text: "Send a message via WhatsApp or Telegram with your date, time, and what you have in mind." },
  { title: "Screening",  text: "A brief screening is required for all bookings. This is standard and applies to everyone equally." },
  { title: "Confirm",    text: "Once screening is complete, a deposit secures your booking. I'll confirm details and look forward to meeting you." },
];

function FramingLine() {
  return (
    <div
      className="absolute left-0 top-0 bottom-0 w-px pointer-events-none"
      style={{
        background: "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
        opacity: 0.22,
      }}
    />
  );
}

export function NoirServicesPage({ model }: { model: ModelConfig }) {
  return (
    <>
      <NoirPageHeader label="Services & rates" title="What I offer" />

      <NoirServices model={model} />

      {/* How it works — framing-line rows, Roman numerals */}
      <section
        className="section-pad"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="content-width">
          <FadeIn>
            <div className="relative pl-8 mb-10">
              <FramingLine />
              <p className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
                — How it works
              </p>
            </div>
          </FadeIn>

          <div className="space-y-0">
            {STEPS.map(({ title, text }, i) => (
              <FadeIn key={i} delay={i * 110}>
                <div
                  className="relative pl-8 flex items-start gap-8 md:gap-14 py-8"
                  style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
                >
                  <FramingLine />
                  <span
                    className="font-display italic font-normal shrink-0 leading-none select-none"
                    style={{
                      fontSize: "clamp(2rem, 4vw, 3.5rem)",
                      color: "color-mix(in srgb, var(--color-accent) 12%, transparent)",
                      lineHeight: 0.85,
                      minWidth: "3rem",
                      textAlign: "right",
                    }}
                  >
                    {ROMAN[i]}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-display italic font-normal text-fg mb-2"
                      style={{ fontSize: "clamp(1.1rem, 2vw, 1.5rem)" }}>
                      {title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed hidden md:block"
                      style={{ color: "var(--color-muted)", opacity: 0.55 }}>
                      {text}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — atmospheric, framing line */}
      <section className="section-pad">
        <div className="content-width">
          <FadeIn>
            <div className="relative pl-8">
              <FramingLine />
              <p className="font-sans uppercase mb-4"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
                {ROMAN[3]}. Contact
              </p>
              <h2 className="font-display italic font-normal text-fg mb-8"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}>
                Have questions? Just ask.
              </h2>
              <p className="font-sans text-sm leading-relaxed mb-8"
                style={{ maxWidth: "36rem", color: "var(--color-muted)", opacity: 0.6 }}>
                I respond to genuine inquiries within 24 hours.
              </p>
              <CTAButtons contact={model.contact} />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
