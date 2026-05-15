import { FadeIn } from "@/components/FadeIn";
import { Dot } from "../Dot";

export function TestimonialSection() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden
      >
        <span
          className="font-display italic font-light"
          style={{
            fontSize: "clamp(18rem, 55vw, 44rem)",
            color: "color-mix(in srgb, var(--color-accent) 3%, transparent)",
            lineHeight: 1,
          }}
        >
          &ldquo;
        </span>
      </div>

      <div className="relative content-width max-w-2xl mx-auto text-center">
        <FadeIn>
          <div className="flex items-center justify-center gap-5 mb-10">
            <div
              className="h-px w-12"
              style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 20%, transparent))" }}
            />
            <Dot />
            <div
              className="h-px w-12"
              style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 20%, transparent))" }}
            />
          </div>

          <p
            className="font-display italic font-light leading-[1.78] mb-8"
            style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.75rem)", color: "color-mix(in srgb, var(--color-fg) 65%, transparent)" }}
          >
            &ldquo;An experience of unparalleled refinement. The attention to
            detail, the discretion, and the genuine connection made it truly
            extraordinary.&rdquo;
          </p>

          <p
            className="font-sans uppercase"
            style={{ fontSize: "9px", letterSpacing: "0.46em", color: "color-mix(in srgb, var(--color-muted) 32%, transparent)" }}
          >
            J.V.&nbsp;&nbsp;·&nbsp;&nbsp;Geneva
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
