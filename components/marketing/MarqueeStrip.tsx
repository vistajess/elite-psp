import { MARQUEE } from "./constants";

export function MarqueeStrip() {
  return (
    <div
      className="overflow-hidden"
      style={{
        backgroundColor: "var(--color-surface)",
        borderTop: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)",
        borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)",
        paddingTop: "1.125rem",
        paddingBottom: "1.125rem",
      }}
    >
      <div
        style={{ display: "inline-flex", animation: "marquee 44s linear infinite", willChange: "transform" }}
      >
        {[...MARQUEE, ...MARQUEE].map((item, i) => (
          <span
            key={i}
            className="font-sans uppercase mx-6"
            style={{
              fontSize: "8px",
              letterSpacing: item === "·" ? "0.05em" : "0.52em",
              color:
                item === "·"
                  ? "color-mix(in srgb, var(--color-accent) 28%, transparent)"
                  : "color-mix(in srgb, var(--color-muted) 36%, transparent)",
              whiteSpace: "nowrap",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
