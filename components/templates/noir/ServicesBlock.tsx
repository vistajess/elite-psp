import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { FadeIn } from "@/components/FadeIn";
import { NotOffered, ROMAN } from "../shared";

export function NoirServices({ model }: { model: ModelConfig }) {
  return (
    <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="content-width">
        <FadeIn>
          <div
            className="flex items-baseline justify-between pb-4 mb-10"
            style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 11%, transparent)" }}
          >
            <p className="font-sans uppercase" style={{ fontSize: "9px", letterSpacing: "0.58em", color: "var(--color-accent)" }}>
              Rates
            </p>
          </div>
        </FadeIn>

        {model.services.map((s, i) => (
          <FadeIn key={i} delay={i * 110}>
            <Link
              href="/contact"
              className="group relative flex items-start gap-8 md:gap-12 py-8 transition-all"
              style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)" }}
            >
              <span
                className="font-display italic font-normal shrink-0 leading-none select-none"
                style={{
                  fontSize: "clamp(3rem, 6vw, 5.5rem)",
                  color: "color-mix(in srgb, var(--color-accent) 12%, transparent)",
                  lineHeight: 0.85,
                  minWidth: "4rem",
                  textAlign: "right",
                  transition: "color 0.4s",
                }}
              >
                {ROMAN[i] ?? String(i + 1)}
              </span>
              <div className="flex-1 pt-1">
                <h3
                  className="font-display italic font-normal text-fg group-hover:text-fg/70 transition-colors mb-2"
                  style={{ fontSize: "clamp(1.2rem, 2.2vw, 1.7rem)" }}
                >
                  {s.title}
                </h3>
                {s.description && (
                  <p className="font-sans text-muted/42 text-sm leading-relaxed hidden md:block group-hover:text-muted/62 transition-colors">
                    {s.description}
                  </p>
                )}
              </div>
              <div className="text-right shrink-0 pt-1">
                <p className="font-display font-normal" style={{ fontSize: "clamp(1rem, 1.6vw, 1.3rem)", color: "var(--color-accent)" }}>
                  from {formatPrice(s.from, s.currency)}
                </p>
                <p className="font-sans text-muted/35 uppercase mt-0.5" style={{ fontSize: "9px", letterSpacing: "0.12em" }}>
                  / {s.unit}
                </p>
              </div>
            </Link>
          </FadeIn>
        ))}

        <FadeIn delay={model.services.length * 110 + 80}>
          <NotOffered model={model} />
        </FadeIn>
      </div>
    </section>
  );
}
