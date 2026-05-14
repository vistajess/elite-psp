import type { PageHeaderProps } from "../types";
import { TOP } from "../shared";

export function BoudoirPageHeader({ label, title }: PageHeaderProps) {
  return (
    <section
      className="section-pad pb-8"
      style={{ backgroundColor: "var(--color-surface)", paddingTop: TOP }}
    >
      <div className="content-width max-w-2xl mx-auto text-center">
        <div className="flex items-center justify-center gap-6 mb-6">
          <div
            className="h-px flex-1"
            style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 22%, transparent))" }}
          />
          <span style={{ color: "color-mix(in srgb, var(--color-accent) 32%, transparent)", fontSize: "8px" }}>◆</span>
          <div
            className="h-px flex-1"
            style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 22%, transparent))" }}
          />
        </div>
        <p className="font-sans uppercase mb-4" style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
          {label}
        </p>
        <h1
          className="font-display italic font-light text-fg leading-tight"
          style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}
        >
          {title}
        </h1>
      </div>
    </section>
  );
}
