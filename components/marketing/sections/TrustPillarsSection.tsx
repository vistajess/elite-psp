import { FadeIn } from "@/components/FadeIn";
import { PILLARS } from "../constants";

export function TrustPillarsSection() {
  return (
    <section
      className="section-pad"
      style={{
        backgroundColor: "var(--color-surface)",
        borderTop: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)",
        borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)",
      }}
    >
      <div className="content-width">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {PILLARS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 100}>
              <div
                style={{
                  paddingTop: "1.75rem",
                  borderTop: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
                }}
              >
                <h3
                  className="font-display italic font-light mb-5"
                  style={{ fontSize: "clamp(1.3rem, 2.2vw, 1.7rem)", color: "var(--color-fg)", letterSpacing: "-0.01em" }}
                >
                  {p.title}
                </h3>
                <p
                  className="font-sans leading-[1.84]"
                  style={{ fontSize: "0.875rem", color: "color-mix(in srgb, var(--color-muted) 50%, transparent)" }}
                >
                  {p.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
