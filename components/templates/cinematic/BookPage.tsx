import Link from "next/link";
import Image from "next/image";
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

export function CinematicBookPage({ model }: { model: ModelConfig }) {
  const photo = model.gallery[0];

  return (
    <div
      className="flex flex-col md:flex-row"
      style={{ minHeight: "100vh" }}
    >
      {/* Left: atmospheric photo panel */}
      {photo && (
        <div
          className="relative w-full md:w-[42%] flex-shrink-0 min-h-[60vw] md:min-h-0"
          style={{ paddingTop: "0" }}
        >
          <Image
            src={photo.src}
            alt={photo.alt || model.name}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 42vw"
            priority
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(11,11,12,0.5) 0%, transparent 55%), linear-gradient(to top, rgba(11,11,12,0.8) 0%, transparent 40%)",
            }}
          />
          {/* Bottom label on photo */}
          <div className="absolute bottom-8 left-8 hidden md:block">
            <p className="font-sans uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}>
              Book
            </p>
            <p className="font-display italic font-normal text-fg"
              style={{ fontSize: "clamp(1.2rem, 2vw, 1.75rem)" }}>
              {model.name}
            </p>
          </div>
        </div>
      )}

      {/* Right: dark content panel */}
      <div
        className="flex-1 flex flex-col justify-center px-8 py-12 md:px-14"
        style={{ paddingTop: `clamp(5rem, 12vw, 8rem)`, paddingBottom: "var(--spacing-section)", backgroundColor: "var(--color-canvas)" }}
      >
        <FadeIn>
          {/* Ghost numeral */}
          <p className="font-display font-normal leading-none select-none mb-6"
            style={{ fontSize: "clamp(3rem, 5vw, 5rem)", color: "color-mix(in srgb, var(--color-accent) 6%, transparent)", lineHeight: 0.88 }}>
            01
          </p>
          <p className="font-sans uppercase mb-3"
            style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}>
            Get in touch
          </p>
          <h1 className="font-display italic font-normal text-fg leading-tight mb-6"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}>
            Book {model.name}
          </h1>
        </FadeIn>

        <FadeIn delay={80}>
          <p className="font-sans text-sm leading-relaxed mb-4"
            style={{ color: "var(--color-muted)", opacity: 0.7, maxWidth: "44ch" }}>
            Reach out via WhatsApp or Telegram with your preferred date, time, and a brief description of what you have in mind.
          </p>
          <p className="font-sans text-sm leading-relaxed mb-8"
            style={{ color: "var(--color-muted)", opacity: 0.7, maxWidth: "44ch" }}>
            All bookings require a brief screening before confirmation. I respond within 24 hours.
          </p>
          <CTAButtons contact={model.contact} />
        </FadeIn>

        {/* Checklist */}
        <FadeIn delay={160}>
          <div className="mt-10 pt-8"
            style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 12%, transparent)" }}>
            <p className="font-sans uppercase mb-5"
              style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}>
              What to include
            </p>
            <ul className="space-y-0">
              {CHECKLIST.map((item, i) => (
                <li key={i}
                  className="flex items-center gap-4 py-3"
                  style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)" }}>
                  <span className="font-display italic font-normal shrink-0"
                    style={{ fontSize: "1rem", color: "color-mix(in srgb, var(--color-accent) 18%, transparent)", minWidth: "1.5rem" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-sans text-sm" style={{ color: "var(--color-muted)", opacity: 0.65 }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        {/* Timing + Discretion */}
        <FadeIn delay={240}>
          <div className="mt-8 pt-6"
            style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}>
            <p className="font-sans text-xs leading-relaxed mb-3"
              style={{ color: "var(--color-muted)", opacity: 0.45 }}>
              48–72 hours minimum notice required. Same-day bookings not accepted.
            </p>
            <p className="font-sans text-xs leading-relaxed"
              style={{ color: "var(--color-muted)", opacity: 0.45 }}>
              All correspondence is treated with complete discretion.{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-fg transition-colors">
                Privacy policy
              </Link>.
            </p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
