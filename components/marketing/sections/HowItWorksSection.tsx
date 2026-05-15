import { FadeIn } from "@/components/FadeIn";
import { STEPS } from "../constants";
import { SectionLabel } from "../SectionLabel";

export function HowItWorksSection() {
  return (
    <section className="section-pad">
      <div className="content-width">
        <FadeIn>
          <div className="flex items-center gap-5 mb-14">
            <div
              className="h-px flex-1"
              style={{ background: "color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
            />
            <SectionLabel>The experience</SectionLabel>
            <div
              className="h-px flex-1"
              style={{ background: "color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
            />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {STEPS.map((s, i) => (
            <FadeIn key={s.num} delay={i * 110}>
              <div>
                <div className="flex items-baseline gap-4 mb-6">
                  <span
                    className="font-display italic font-light shrink-0"
                    style={{
                      fontSize: "3rem",
                      color: "color-mix(in srgb, var(--color-accent) 18%, transparent)",
                      lineHeight: 1,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {s.num}
                  </span>
                  <div
                    className="flex-1 h-px self-center"
                    style={{ background: "color-mix(in srgb, var(--color-accent) 10%, transparent)" }}
                  />
                </div>
                <h3
                  className="font-display italic font-light mb-4"
                  style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", color: "var(--color-fg)", letterSpacing: "-0.015em" }}
                >
                  {s.title}
                </h3>
                <p
                  className="font-sans leading-[1.82]"
                  style={{ fontSize: "0.875rem", color: "color-mix(in srgb, var(--color-muted) 54%, transparent)" }}
                >
                  {s.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
