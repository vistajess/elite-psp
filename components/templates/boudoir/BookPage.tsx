import Link from "next/link";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";
import type { ModelConfig } from "@/lib/types";
import { TOP } from "../shared";

const CHECKLIST = [
  "Your preferred date and time",
  "The type of booking you have in mind",
  "Your location or preferred venue",
  "Any questions about services or rates",
];

function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center gap-5 my-3">
      <div className="h-px flex-1 max-w-[100px]"
        style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 20%, transparent))" }} />
      <span style={{ color: "color-mix(in srgb, var(--color-accent) 30%, transparent)", fontSize: "8px" }}>◆</span>
      <div className="h-px flex-1 max-w-[100px]"
        style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 20%, transparent))" }} />
    </div>
  );
}

export function BoudoirBookPage({ model }: { model: ModelConfig }) {
  return (
    <>
      {/* Header — centered ornamental */}
      <section
        className="section-pad pb-10"
        style={{ backgroundColor: "var(--color-surface)", paddingTop: TOP }}
      >
        <div className="content-width max-w-xl mx-auto text-center">
          <FadeIn>
            <OrnamentalDivider />
            <p className="font-sans uppercase mt-8 mb-4"
              style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
              Get in touch
            </p>
            <h1 className="font-display italic font-light text-fg leading-tight mb-6"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>
              Book {model.name}
            </h1>
            <OrnamentalDivider />
          </FadeIn>
        </div>
      </section>

      {/* Intro + CTA — centered narrow */}
      <section className="section-pad">
        <div className="content-width max-w-xl mx-auto text-center">
          <FadeIn>
            <p className="font-display italic font-light text-fg mb-5"
              style={{ fontSize: "clamp(1.15rem, 2.2vw, 1.5rem)", lineHeight: 1.5 }}>
              I&apos;d love to hear from you.
            </p>
            <p className="font-sans text-sm leading-relaxed mb-5"
              style={{ color: "var(--color-muted)", opacity: 0.7 }}>
              Reach out via WhatsApp or Telegram with your preferred date, time, and a brief description of what you have in mind. I respond to genuine inquiries within 24 hours.
            </p>
            <p className="font-sans text-sm leading-relaxed mb-8"
              style={{ color: "var(--color-muted)", opacity: 0.7 }}>
              A brief screening is required for all bookings — this is standard and applies to everyone equally.
            </p>
            <div className="flex justify-center">
              <CTAButtons contact={model.contact} />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Checklist — centered with ◆ bullets */}
      <section
        className="section-pad"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="content-width max-w-lg mx-auto text-center">
          <FadeIn>
            <OrnamentalDivider />
            <p className="font-sans uppercase mt-8 mb-8"
              style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
              What to include in your first message
            </p>
            <ul className="space-y-4 mb-8 text-left inline-block">
              {CHECKLIST.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span style={{ color: "color-mix(in srgb, var(--color-accent) 45%, transparent)", fontSize: "8px", marginTop: "0.35rem" }}>
                    ◆
                  </span>
                  <span className="font-sans text-sm" style={{ color: "var(--color-muted)", opacity: 0.75 }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <p className="font-sans text-xs leading-relaxed italic"
              style={{ color: "var(--color-muted)", opacity: 0.45 }}>
              Please plan ahead — a minimum of 48–72 hours notice is appreciated. Same-day bookings are not accepted.
            </p>
            <OrnamentalDivider />
          </FadeIn>
        </div>
      </section>

      {/* Discretion */}
      <section className="section-pad text-center">
        <div className="content-width max-w-lg mx-auto">
          <FadeIn>
            <p className="font-sans uppercase mb-4"
              style={{ fontSize: "9px", letterSpacing: "0.55em", color: "color-mix(in srgb, var(--color-accent) 50%, transparent)" }}>
              Discretion
            </p>
            <p className="font-display italic font-light text-fg mb-4"
              style={{ fontSize: "clamp(1.1rem, 2vw, 1.4rem)", lineHeight: 1.5 }}>
              Your privacy is as important to me as my own.
            </p>
            <p className="font-sans text-sm leading-relaxed"
              style={{ color: "var(--color-muted)", opacity: 0.6 }}>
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
