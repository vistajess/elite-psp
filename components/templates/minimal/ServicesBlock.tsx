import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { FadeIn } from "@/components/FadeIn";
import { NotOffered } from "../shared";

export function MinimalServices({ model }: { model: ModelConfig }) {
  return (
    <section className="section-pad">
      <div className="content-width">
        <FadeIn>
          <div
            className="grid gap-6 items-baseline py-3 font-sans uppercase text-muted/32"
            style={{
              gridTemplateColumns: "2.5rem 1fr auto",
              fontSize: "9px",
              letterSpacing: "0.48em",
              borderTop: "1px solid color-mix(in srgb, var(--color-accent) 18%, transparent)",
              borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 10%, transparent)",
            }}
          >
            <span>#</span>
            <span>Service</span>
            <span>Rate</span>
          </div>
        </FadeIn>

        {model.services.map((s, i) => (
          <FadeIn key={i} delay={i * 80}>
            <Link
              href="/contact"
              className="group grid gap-6 items-center py-8 transition-colors"
              style={{
                gridTemplateColumns: "2.5rem 1fr auto",
                borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)",
              }}
            >
              <span
                className="font-sans tabular-nums"
                style={{ fontSize: "10px", color: "color-mix(in srgb, var(--color-accent) 35%, transparent)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p
                  className="font-display font-light text-fg/88 group-hover:text-fg transition-colors"
                  style={{ fontSize: "clamp(1rem, 1.8vw, 1.45rem)", letterSpacing: "-0.01em" }}
                >
                  {s.title}
                </p>
                {s.description && (
                  <p className="font-sans text-muted/38 text-xs mt-1 hidden md:block leading-relaxed" style={{ maxWidth: "50ch" }}>
                    {s.description}
                  </p>
                )}
              </div>
              <div className="text-right">
                <p
                  className="font-display font-light"
                  style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.2rem)", color: "var(--color-accent)" }}
                >
                  {formatPrice(s.from, s.currency)}
                </p>
                <p className="font-sans text-muted/32 uppercase mt-0.5" style={{ fontSize: "9px", letterSpacing: "0.1em" }}>
                  / {s.unit}
                </p>
              </div>
            </Link>
          </FadeIn>
        ))}

        <FadeIn delay={model.services.length * 80 + 60}>
          <NotOffered model={model} />
        </FadeIn>
      </div>
    </section>
  );
}
