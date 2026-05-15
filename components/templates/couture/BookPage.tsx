import Link from "next/link";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";
import type { ModelConfig } from "@/lib/types";
import { CouturePageHeader } from "./PageHeader";

const CHECKLIST = [
  "Your preferred date and time",
  "The type of booking you have in mind",
  "Your location or preferred venue",
  "Any questions about services or rates",
];

export function CoutureBookPage({ model }: { model: ModelConfig }) {
  const px = "max(1.5rem, calc(50vw - 600px))";

  return (
    <>
      <CouturePageHeader label="Get in touch" title={`Book ${model.name}`} />

      {/* Main — 2/3 info + 1/3 checklist with dot leaders */}
      <section
        style={{
          paddingLeft: px,
          paddingRight: px,
          paddingTop: "var(--spacing-section)",
          paddingBottom: "var(--spacing-section)",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-16 md:gap-24 items-start">

          {/* Left: reach out */}
          <FadeIn>
            <p className="font-sans uppercase mb-5"
              style={{ fontSize: "9px", letterSpacing: "0.6em", color: "color-mix(in srgb, var(--color-accent) 38%, transparent)" }}>
              How to reach me
            </p>
            <h2 className="font-display font-light text-fg leading-none mb-8"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)", letterSpacing: "-0.03em" }}>
              Let&apos;s make plans.
            </h2>
            <p className="font-sans text-sm leading-relaxed mb-4"
              style={{ color: "var(--color-muted)", opacity: 0.65, maxWidth: "44ch" }}>
              Reach out via WhatsApp or Telegram with your preferred date, time, and a brief description of what you have in mind.
            </p>
            <p className="font-sans text-sm leading-relaxed mb-10"
              style={{ color: "var(--color-muted)", opacity: 0.65, maxWidth: "44ch" }}>
              All bookings require a brief screening before confirmation — a standard I apply equally to everyone. I respond to genuine inquiries within 24 hours.
            </p>
            <CTAButtons contact={model.contact} />
          </FadeIn>

          {/* Right: dot-leader checklist */}
          <FadeIn delay={80}>
            <div>
              <p className="font-sans uppercase mb-6"
                style={{ fontSize: "9px", letterSpacing: "0.5em", color: "color-mix(in srgb, var(--color-accent) 40%, transparent)" }}>
                What to include
              </p>
              <div className="space-y-0">
                {CHECKLIST.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 py-5"
                    style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
                  >
                    <span className="font-display font-light shrink-0 leading-none mt-0.5"
                      style={{ fontSize: "0.85rem", color: "color-mix(in srgb, var(--color-accent) 25%, transparent)", minWidth: "1.5rem" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-sans text-sm" style={{ color: "var(--color-muted)", opacity: 0.7 }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <p className="font-sans text-xs leading-relaxed mt-5"
                style={{ color: "var(--color-muted)", opacity: 0.38 }}>
                48–72h notice minimum. Same-day bookings are not accepted.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Discretion — edge-to-edge flex band */}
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
                Discretion
              </p>
              <h2 className="font-display font-light text-fg leading-none"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)", letterSpacing: "-0.03em" }}>
                Your privacy is my priority.
              </h2>
            </div>
            <p className="font-sans text-sm leading-relaxed md:max-w-xs"
              style={{ color: "var(--color-muted)", opacity: 0.55 }}>
              All correspondence is treated with complete discretion. Your details are never shared.{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-fg transition-colors">
                Privacy policy
              </Link>.
            </p>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
