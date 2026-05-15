import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { FadeIn } from "@/components/FadeIn";
import { NotOffered } from "../shared";

export function EditorialServices({ model }: { model: ModelConfig }) {
  return (
    <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="content-width">
        {model.services.map((s, i) => (
          <FadeIn key={i} delay={i * 100}>
            <Link
              href="/contact"
              className="group relative flex items-start md:items-center justify-between gap-6 py-6 md:py-9 transition-colors"
              style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
            >
              <span
                className="absolute left-0 top-0 bottom-0 w-px origin-top transition-transform duration-500 ease-out scale-y-0 group-hover:scale-y-100"
                style={{ backgroundColor: "var(--color-accent)" }}
                aria-hidden
              />
              <span
                className="font-display font-light shrink-0 leading-none select-none hidden md:block mt-0.5"
                style={{
                  fontSize: "clamp(1.6rem, 2.4vw, 2rem)",
                  color: "color-mix(in srgb, var(--color-accent) 15%, transparent)",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 pl-1 md:pl-0">
                <h3
                  className="font-display font-normal text-fg group-hover:text-fg/75 transition-colors mb-1.5"
                  style={{ fontSize: "clamp(1.2rem, 2vw, 1.6rem)" }}
                >
                  {s.title}
                </h3>
                {s.description && (
                  <p className="text-muted/50 text-sm leading-relaxed max-w-lg hidden md:block group-hover:text-muted/70 transition-colors">
                    {s.description}
                  </p>
                )}
              </div>
              <div className="text-right shrink-0">
                <p
                  className="font-display font-light"
                  style={{ fontSize: "clamp(1rem, 1.6vw, 1.3rem)", color: "var(--color-accent)" }}
                >
                  from {formatPrice(s.from, s.currency)}
                </p>
                <p className="text-muted/40 text-xs uppercase tracking-[0.1em] mt-0.5">/ {s.unit}</p>
              </div>
              <span
                className="text-muted/20 group-hover:text-muted/60 transition-all translate-x-0 group-hover:translate-x-2 hidden md:block"
                aria-hidden
              >
                →
              </span>
            </Link>
          </FadeIn>
        ))}
        <FadeIn delay={model.services.length * 100 + 80}>
          <NotOffered model={model} />
        </FadeIn>
      </div>
    </section>
  );
}
