import Link from "next/link";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";
import type { ModelConfig } from "@/lib/types";
import { ROMAN } from "../shared";
import { NoirPageHeader } from "./PageHeader";

const CHECKLIST = [
  "Your preferred date and time",
  "The type of booking you have in mind",
  "Your location or preferred venue",
  "Any questions about services or rates",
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

export function NoirBookPage({ model }: { model: ModelConfig }) {
  return (
    <>
      <NoirPageHeader label="Get in touch" title={`Book ${model.name}`} />

      {/* I. Contact */}
      <section className="section-pad">
        <div className="content-width">
          <FadeIn>
            <div className="relative pl-8">
              <FramingLine />
              <p className="font-sans uppercase mb-5"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
                {ROMAN[0]}. Get in touch
              </p>
              <h2 className="font-display italic font-normal text-fg mb-8"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}>
                Make contact.
              </h2>
              <p className="font-sans text-sm leading-relaxed mb-4"
                style={{ color: "var(--color-muted)", opacity: 0.65, maxWidth: "44ch" }}>
                Reach out via WhatsApp or Telegram with your preferred date, time, and a brief description of what you have in mind.
              </p>
              <p className="font-sans text-sm leading-relaxed mb-10"
                style={{ color: "var(--color-muted)", opacity: 0.65, maxWidth: "44ch" }}>
                All bookings require a brief screening before confirmation. I respond to genuine inquiries within 24 hours.
              </p>
              <CTAButtons contact={model.contact} />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* II. What to include */}
      <section
        className="section-pad"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="content-width">
          <FadeIn>
            <div className="relative pl-8 mb-8">
              <FramingLine />
              <p className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
                {ROMAN[1]}. What to include
              </p>
            </div>
          </FadeIn>

          <div className="space-y-0">
            {CHECKLIST.map((item, i) => (
              <FadeIn key={i} delay={i * 60}>
                <div
                  className="relative pl-8 flex items-start gap-8 md:gap-14 py-6"
                  style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
                >
                  <FramingLine />
                  <span
                    className="font-display italic font-normal shrink-0 leading-none select-none"
                    style={{
                      fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                      color: "color-mix(in srgb, var(--color-accent) 12%, transparent)",
                      lineHeight: 0.85,
                      minWidth: "2.5rem",
                      textAlign: "right",
                    }}
                  >
                    {ROMAN[i]}
                  </span>
                  <span className="font-sans text-sm pt-1" style={{ color: "var(--color-muted)", opacity: 0.7 }}>
                    {item}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={280}>
            <p className="font-sans text-xs leading-relaxed mt-8 pl-8"
              style={{ color: "var(--color-muted)", opacity: 0.4 }}>
              48–72 hours minimum notice required. Same-day bookings are not accepted.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* III. Discretion */}
      <section className="section-pad">
        <div className="content-width">
          <FadeIn>
            <div className="relative pl-8">
              <FramingLine />
              <p className="font-sans uppercase mb-4"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
                {ROMAN[2]}. Discretion
              </p>
              <p className="font-display italic font-light text-fg mb-5"
                style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)", lineHeight: 1.4 }}>
                Your privacy is as important to me as my own.
              </p>
              <p className="font-sans text-sm leading-relaxed"
                style={{ color: "var(--color-muted)", opacity: 0.55, maxWidth: "44ch" }}>
                All correspondence is treated with complete discretion. Your details are never shared.{" "}
                <Link href="/privacy" className="underline underline-offset-2 hover:text-fg transition-colors">
                  Privacy policy
                </Link>.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
