import type { ModelConfig } from "@/lib/types";

/** Roman numerals for Noir service numbering (up to 5) */
export const ROMAN = ["I", "II", "III", "IV", "V"];

/** Vertical offset that clears the fixed nav + adds breathing room */
export const TOP = "clamp(6rem, 14vh, 9rem)";

export function NotOffered({ model }: { model: ModelConfig }) {
  if (!model.notOffered?.length) return null;
  return (
    <div
      className="mt-12 p-7"
      style={{
        border: "1px solid color-mix(in srgb, var(--color-accent) 15%, transparent)",
        backgroundColor: "var(--color-surface)",
      }}
    >
      <p
        className="font-sans uppercase mb-4"
        style={{ fontSize: "9px", letterSpacing: "0.28em", color: "var(--color-accent)" }}
      >
        What I don&apos;t offer
      </p>
      <ul className="space-y-2">
        {model.notOffered!.map((item, i) => (
          <li key={i} className="flex items-start gap-2 font-sans text-sm text-muted/58">
            <span className="mt-0.5 text-muted/35">×</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
