import Link from "next/link";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";
import type { ModelConfig } from "@/lib/types";
import { MinimalPageHeader } from "./PageHeader";

const CHECKLIST = [
  "Your preferred date and time",
  "The type of booking you have in mind",
  "Your location or preferred venue",
  "Any questions about services or rates",
];

export function MinimalBookPage({ model }: { model: ModelConfig }) {
  return (
    <>
      <MinimalPageHeader label="Get in touch" title={`Book ${model.name}`} />

      {/* Main — 2/3 + 1/3 */}
      <section className="section-pad">
        <div className="content-width">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-12 md:gap-24 items-start">

            {/* Left: info + CTA */}
            <FadeIn>
              <p className="font-display font-light italic text-fg mb-6"
                style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.9rem)", lineHeight: 1.4 }}>
                Reach out via WhatsApp or Telegram with your preferred date, time, and what you have in mind.
              </p>
              <p className="font-sans text-sm leading-relaxed mb-8"
                style={{ color: "var(--color-muted)", opacity: 0.6, maxWidth: "44ch" }}>
                All bookings require a brief screening before confirmation. This is standard and applies to everyone equally. I respond to genuine inquiries within 24 hours.
              </p>
              <CTAButtons contact={model.contact} size="lg" />
            </FadeIn>

            {/* Right: tabular checklist */}
            <FadeIn delay={80}>
              <div>
                <div className="pb-4 mb-1"
                  style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 18%, transparent)" }}>
                  <p className="font-sans uppercase"
                    style={{ fontSize: "9px", letterSpacing: "0.55em", color: "color-mix(in srgb, var(--color-accent) 50%, transparent)" }}>
                    What to include
                  </p>
                </div>
                {CHECKLIST.map((item, i) => (
                  <div key={i}
                    className="grid gap-4 items-start py-5"
                    style={{
                      gridTemplateColumns: "1.5rem 1fr",
                      borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)",
                    }}>
                    <span className="font-sans tabular-nums"
                      style={{ fontSize: "10px", letterSpacing: "0.3em", color: "color-mix(in srgb, var(--color-accent) 35%, transparent)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-sans text-sm" style={{ color: "var(--color-muted)", opacity: 0.65 }}>
                      {item}
                    </span>
                  </div>
                ))}
                <p className="font-sans text-xs leading-relaxed mt-5"
                  style={{ color: "var(--color-muted)", opacity: 0.4 }}>
                  48–72h notice minimum. No same-day bookings.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Discretion — typographic, no decoration */}
      <section
        style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)", paddingTop: "var(--spacing-section)", paddingBottom: "var(--spacing-section)" }}>
        <div className="content-width">
          <FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-8">
              <div>
                <p className="font-sans uppercase mb-4"
                  style={{ fontSize: "9px", letterSpacing: "0.55em", color: "color-mix(in srgb, var(--color-accent) 50%, transparent)" }}>
                  Discretion
                </p>
                <p className="font-sans text-sm leading-relaxed" style={{ color: "var(--color-muted)", opacity: 0.6 }}>
                  All correspondence is treated with complete discretion. Your details are never shared.{" "}
                  <Link href="/privacy" className="underline underline-offset-2 hover:text-fg transition-colors">
                    Privacy policy
                  </Link>.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
