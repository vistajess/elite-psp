import type { PageHeaderProps } from "../types";
import { TOP } from "../shared";

export function CouturePageHeader({ label, title }: PageHeaderProps) {
  return (
    <section
      style={{
        paddingTop: TOP,
        paddingBottom: "var(--spacing-section)",
        paddingLeft: "max(1.5rem, calc(50vw - 600px))",
        paddingRight: "max(1.5rem, calc(50vw - 600px))",
        borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
      }}
    >
      <p
        className="font-sans uppercase mb-5"
        style={{ fontSize: "9px", letterSpacing: "0.6em", color: "color-mix(in srgb, var(--color-accent) 38%, transparent)" }}
      >
        {label}
      </p>
      <h1
        className="font-display font-light text-fg leading-none"
        style={{ fontSize: "clamp(4rem, 12vw, 10rem)", letterSpacing: "-0.04em" }}
      >
        {title}
      </h1>
    </section>
  );
}
