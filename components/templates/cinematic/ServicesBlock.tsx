import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { FadeIn } from "@/components/FadeIn";
import { NotOffered } from "../shared";

export function CinematicServices({ model }: { model: ModelConfig }) {
  return (
    <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="content-width">
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-px"
          style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
        >
          {model.services.map((s, i) => (
            <FadeIn key={i} delay={i * 130}>
              <Link
                href="/contact"
                className="group flex flex-col p-8 md:p-10 transition-all duration-500 hover:-translate-y-1"
                style={{ backgroundColor: "var(--color-surface)" }}
              >
                <div
                  className="relative mb-8 h-px overflow-hidden"
                  style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 15%, transparent)" }}
                >
                  <div
                    className="absolute inset-0 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"
                    style={{ backgroundColor: "var(--color-accent)" }}
                  />
                </div>
                <span
                  className="font-display font-normal leading-none select-none mb-7"
                  style={{ fontSize: "clamp(2.2rem, 3.5vw, 3rem)", color: "color-mix(in srgb, var(--color-accent) 12%, transparent)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display font-normal text-fg leading-snug mb-4 flex-1" style={{ fontSize: "clamp(1.1rem, 1.7vw, 1.4rem)" }}>
                  {s.title}
                </h3>
                {s.description && (
                  <p
                    className="font-sans text-muted/42 text-xs leading-relaxed mb-6 group-hover:text-muted/62 transition-colors duration-400 hidden md:block"
                    style={{ letterSpacing: "0.02em" }}
                  >
                    {s.description}
                  </p>
                )}
                <div className="mt-auto">
                  <p className="font-display font-normal" style={{ fontSize: "clamp(1.05rem, 1.5vw, 1.3rem)", color: "var(--color-accent)" }}>
                    from {formatPrice(s.from, s.currency)}
                  </p>
                  <p className="font-sans text-muted/35 uppercase mt-0.5" style={{ fontSize: "9px", letterSpacing: "0.22em" }}>
                    / {s.unit}
                  </p>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={model.services.length * 130 + 80}>
          <NotOffered model={model} />
        </FadeIn>
      </div>
    </section>
  );
}
