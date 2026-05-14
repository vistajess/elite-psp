import type { PageHeaderProps } from "../types";
import { TOP } from "../shared";

export function EditorialPageHeader({ label, title }: PageHeaderProps) {
  return (
    <section
      className="section-pad pb-8"
      style={{ backgroundColor: "var(--color-surface)", paddingTop: TOP }}
    >
      <div className="content-width relative">
        <p
          className="absolute right-0 top-0 font-display font-light leading-none select-none pointer-events-none hidden md:block"
          style={{
            fontSize: "clamp(5rem, 10vw, 9rem)",
            color: "color-mix(in srgb, var(--color-accent) 6%, transparent)",
            lineHeight: 0.88,
          }}
        >
          01
        </p>
        <p className="font-sans uppercase mb-4" style={{ fontSize: "9px", letterSpacing: "0.32em", color: "var(--color-accent)" }}>
          {label}
        </p>
        <h1
          className="font-display font-light text-fg leading-tight"
          style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}
        >
          {title}
        </h1>
        <div className="w-10 h-px mt-6" style={{ backgroundColor: "var(--color-accent)", opacity: 0.38 }} />
      </div>
    </section>
  );
}
