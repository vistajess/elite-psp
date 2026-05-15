import Link from "next/link";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";
import type { ModelConfig } from "@/lib/types";
import { TOP } from "../shared";
import { EditorialPageHeader } from "./PageHeader";

const CHECKLIST = [
  "Your preferred date and time",
  "The type of booking you have in mind",
  "Your location or preferred venue",
  "Any questions about services or rates",
];

export function EditorialBookPage({ model }: { model: ModelConfig }) {
  return (
    <>
      <EditorialPageHeader label="Get in touch" title={`Book ${model.name}`} />

      {/* Main 2-col */}
      <section className="section-pad">
        <div className="content-width">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px"
            style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 8%, transparent)" }}>

            {/* Left: reach out */}
            <FadeIn>
              <div className="p-8 md:p-12" style={{ backgroundColor: "var(--color-canvas)" }}>
                <p className="font-sans uppercase mb-5"
                  style={{ fontSize: "9px", letterSpacing: "0.32em", color: "var(--color-accent)" }}>
                  How to reach me
                </p>
                <h2 className="font-display font-light text-fg mb-6"
                  style={{ fontSize: "clamp(1.6rem, 3vw, 2.5rem)" }}>
                  Let&apos;s make plans.
                </h2>
                <p className="font-sans text-sm leading-relaxed mb-4"
                  style={{ color: "var(--color-muted)", opacity: 0.75, maxWidth: "40ch" }}>
                  Reach out via WhatsApp or Telegram with your preferred date, time, and a brief description of what you have in mind. I respond to genuine inquiries within 24 hours.
                </p>
                <p className="font-sans text-sm leading-relaxed mb-8"
                  style={{ color: "var(--color-muted)", opacity: 0.75, maxWidth: "40ch" }}>
                  All bookings require a brief screening process before confirmation — a firm standard I apply to everyone equally.
                </p>
                <CTAButtons contact={model.contact} />
              </div>
            </FadeIn>

            {/* Right: editorial framed checklist */}
            <FadeIn delay={80}>
              <div className="p-8 md:p-12 flex flex-col" style={{ backgroundColor: "var(--color-surface)" }}>
                <p className="font-sans uppercase mb-6"
                  style={{ fontSize: "9px", letterSpacing: "0.32em", color: "var(--color-accent)" }}>
                  What to include
                </p>
                <ul className="space-y-0 flex-1">
                  {CHECKLIST.map((item, i) => (
                    <li key={i}
                      className="flex items-start gap-4 py-4"
                      style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}>
                      <span className="font-display font-light shrink-0 leading-none mt-0.5"
                        style={{ fontSize: "0.9rem", color: "color-mix(in srgb, var(--color-accent) 35%, transparent)" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-sans text-sm" style={{ color: "var(--color-muted)", opacity: 0.75 }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="font-sans text-xs leading-relaxed mt-6 pt-5"
                  style={{
                    borderTop: "1px solid color-mix(in srgb, var(--color-accent) 10%, transparent)",
                    color: "var(--color-muted)", opacity: 0.5,
                  }}>
                  Please plan ahead — 48–72 hours minimum notice required. Same-day bookings are not accepted.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Discretion */}
      <section className="section-pad border-t"
        style={{ borderColor: "color-mix(in srgb, var(--color-accent) 10%, transparent)", backgroundColor: "var(--color-surface)" }}>
        <div className="content-width max-w-2xl">
          <FadeIn>
            <p className="font-sans uppercase mb-4"
              style={{ fontSize: "9px", letterSpacing: "0.32em", color: "var(--color-accent)" }}>
              Discretion
            </p>
            <p className="font-sans text-sm leading-relaxed" style={{ color: "var(--color-muted)", opacity: 0.7 }}>
              All correspondence is treated with complete discretion. Your details are never shared.{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-fg transition-colors">
                Privacy policy
              </Link>.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
