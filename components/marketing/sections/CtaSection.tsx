import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";

export function CtaSection() {
  return (
    <section
      className="relative overflow-hidden section-pad"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <Image
        src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80&auto=format&fit=crop"
        alt=""
        fill
        className="object-cover"
        style={{ objectPosition: "50% 40%", opacity: 0.07 }}
        sizes="100vw"
        aria-hidden
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, var(--color-surface) 0%, color-mix(in srgb, var(--color-surface) 85%, transparent) 50%, var(--color-surface) 100%)",
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "color-mix(in srgb, var(--color-accent) 10%, transparent)" }}
      />

      <div className="relative content-width">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 md:gap-20">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="h-px w-8"
                  style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 35%, transparent)" }}
                />
                <p
                  className="font-sans uppercase"
                  style={{ fontSize: "9px", letterSpacing: "0.55em", color: "color-mix(in srgb, var(--color-accent) 50%, transparent)" }}
                >
                  By appointment only
                </p>
              </div>
              <h2
                className="font-display italic font-light leading-none"
                style={{ fontSize: "clamp(3.5rem, 8vw, 7.5rem)", letterSpacing: "-0.025em", color: "var(--color-fg)" }}
              >
                Begin your
                <br />experience.
              </h2>
            </div>

            <div className="flex flex-col gap-5 md:items-end md:pb-2">
              <Link
                href="/browse"
                className="font-sans uppercase"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  fontSize: "9px",
                  letterSpacing: "0.44em",
                  color: "var(--color-accent)",
                  border: "1px solid color-mix(in srgb, var(--color-accent) 30%, transparent)",
                  padding: "0.9rem 1.875rem",
                  transition: "border-color 0.3s, color 0.3s",
                }}
              >
                Browse Companions
              </Link>
              <Link
                href="/contact"
                className="link-underline font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.38em", color: "color-mix(in srgb, var(--color-muted) 38%, transparent)" }}
              >
                Private enquiry →
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
