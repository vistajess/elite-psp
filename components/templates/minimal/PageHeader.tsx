import type { PageHeaderProps } from "../types";
import { TOP } from "../shared";

export function MinimalPageHeader({ label, title }: PageHeaderProps) {
  return (
    <section style={{ paddingTop: TOP }}>
      <div
        className="content-width pt-8"
        style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 18%, transparent)" }}
      >
        <p
          className="font-sans uppercase mb-5"
          style={{ fontSize: "9px", letterSpacing: "0.55em", color: "color-mix(in srgb, var(--color-accent) 55%, transparent)" }}
        >
          {label}
        </p>
        <h1
          className="font-display font-light text-fg leading-none"
          style={{ fontSize: "clamp(4rem, 14vw, 11rem)", letterSpacing: "-0.03em" }}
        >
          {title}
        </h1>
      </div>
    </section>
  );
}
