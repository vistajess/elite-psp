import type { PageHeaderProps } from "../types";
import { TOP } from "../shared";

export function NoirPageHeader({ label, title }: PageHeaderProps) {
  return (
    <section style={{ paddingTop: TOP, paddingBottom: "var(--spacing-section)" }}>
      <div className="content-width">
        <div className="relative pl-8">
          <div
            className="absolute left-0 top-0 bottom-0"
            style={{
              width: "1px",
              background: "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
              opacity: 0.28,
            }}
          />
          <p className="font-sans uppercase mb-4" style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
            {label}
          </p>
          <h1
            className="font-display italic font-normal text-fg leading-tight"
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}
          >
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
