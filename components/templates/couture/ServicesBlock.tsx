import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { FadeIn } from "@/components/FadeIn";
import { NotOffered } from "../shared";

export function CoutureServices({ model }: { model: ModelConfig }) {
  return (
    <section>
      <FadeIn>
        <div
          className="flex items-baseline justify-between py-5"
          style={{
            paddingLeft: "max(1.5rem, calc(50vw - 600px))",
            paddingRight: "max(1.5rem, calc(50vw - 600px))",
            borderTop: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
            borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)",
          }}
        >
          <p className="font-sans uppercase text-muted/32" style={{ fontSize: "9px", letterSpacing: "0.55em" }}>
            Rates
          </p>
        </div>
      </FadeIn>

      {model.services.map((s, i) => (
        <FadeIn key={i} delay={i * 110}>
          <Link
            href="/contact"
            className="group flex items-center transition-colors duration-300"
            style={{
              paddingLeft: "max(1.5rem, calc(50vw - 600px))",
              paddingRight: "max(1.5rem, calc(50vw - 600px))",
              paddingTop: "clamp(1.5rem, 3vw, 3rem)",
              paddingBottom: "clamp(1.5rem, 3vw, 3rem)",
              backgroundColor: i % 2 === 0 ? "var(--color-canvas)" : "var(--color-surface)",
              borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)",
            }}
          >
            <span
              className="font-display font-light leading-none select-none shrink-0"
              style={{
                fontSize: "clamp(2.5rem, 5.5vw, 5rem)",
                color: "color-mix(in srgb, var(--color-accent) 10%, transparent)",
                letterSpacing: "-0.04em",
                lineHeight: 0.88,
                width: "clamp(3.5rem, 7vw, 6.5rem)",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              className="font-display font-light text-fg group-hover:text-fg/65 transition-colors flex-1 text-center"
              style={{ fontSize: "clamp(1.3rem, 3vw, 2.6rem)", letterSpacing: "-0.02em" }}
            >
              {s.title}
            </span>
            <div className="text-right shrink-0" style={{ width: "clamp(5rem, 10vw, 9rem)" }}>
              <p
                className="font-display font-light"
                style={{ fontSize: "clamp(1rem, 1.7vw, 1.5rem)", color: "var(--color-accent)" }}
              >
                {formatPrice(s.from, s.currency)}
              </p>
              <p className="font-sans text-muted/32 uppercase mt-0.5" style={{ fontSize: "9px", letterSpacing: "0.12em" }}>
                / {s.unit}
              </p>
            </div>
          </Link>
        </FadeIn>
      ))}

      <FadeIn delay={model.services.length * 110 + 80}>
        <div style={{ paddingLeft: "max(1.5rem, calc(50vw - 600px))", paddingRight: "max(1.5rem, calc(50vw - 600px))", paddingTop: "var(--spacing-section)", paddingBottom: "var(--spacing-section)" }}>
          <NotOffered model={model} />
        </div>
      </FadeIn>
    </section>
  );
}
