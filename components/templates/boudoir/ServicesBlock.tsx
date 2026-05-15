import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { FadeIn } from "@/components/FadeIn";
import { NotOffered } from "../shared";

export function BoudoirServices({ model }: { model: ModelConfig }) {
  return (
    <section className="section-pad">
      <div className="content-width">
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-px"
          style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 7%, transparent)" }}
        >
          {model.services.map((s, i) => (
            <FadeIn key={i} delay={i * 100}>
              <Link
                href="/contact"
                className="group flex flex-col p-8 md:p-10 transition-colors duration-300"
                style={{ backgroundColor: "var(--color-surface)" }}
              >
                <div
                  className="h-px mb-8 transition-all duration-500 group-hover:w-16"
                  style={{ width: "28px", backgroundColor: "var(--color-accent)", opacity: 0.52 }}
                />
                <h3
                  className="font-display italic font-light text-fg leading-snug mb-3"
                  style={{ fontSize: "clamp(1.2rem, 1.9vw, 1.55rem)" }}
                >
                  {s.title}
                </h3>
                {s.description && (
                  <p className="font-sans text-muted/45 text-sm leading-relaxed mb-6 flex-1 group-hover:text-muted/65 transition-colors">
                    {s.description}
                  </p>
                )}
                <div className="mt-auto">
                  <p className="font-display font-light" style={{ fontSize: "clamp(1rem, 1.5vw, 1.25rem)", color: "var(--color-accent)" }}>
                    from {formatPrice(s.from, s.currency)}
                  </p>
                  <p className="font-sans text-muted/32 uppercase mt-0.5" style={{ fontSize: "9px", letterSpacing: "0.12em" }}>
                    / {s.unit}
                  </p>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={model.services.length * 100 + 80}>
          <NotOffered model={model} />
        </FadeIn>
      </div>
    </section>
  );
}
