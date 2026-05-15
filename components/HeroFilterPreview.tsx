"use client";

const PRESETS = [
  { label: "Rose Warm",    filter: "sepia(0.28) saturate(1.5) brightness(0.88) contrast(0.95)" },
  { label: "Amber Glow",   filter: "sepia(0.48) saturate(1.25) brightness(0.88) contrast(0.9)" },
  { label: "Deep Crimson", filter: "sepia(0.22) saturate(2) hue-rotate(-22deg) brightness(0.82) contrast(0.95)" },
  { label: "Soft Blush",   filter: "sepia(0.1) saturate(1.55) hue-rotate(338deg) brightness(0.92) contrast(0.95)" },
  { label: "Cool Slate",   filter: "brightness(0.82) saturate(0.65) hue-rotate(195deg) contrast(1.06)" },
  { label: "Film / Desat", filter: "saturate(0.3) contrast(1.1) brightness(0.84) sepia(0.18)" },
  { label: "No filter",    filter: "none" },
];

export function HeroFilterPreview() {
  const apply = (filter: string) => {
    const el = document.getElementById("hero-bg-img");
    if (el) (el as HTMLImageElement).style.filter = filter;
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "1.5rem",
        right: "1.5rem",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: "0.35rem",
        pointerEvents: "auto",
      }}
    >
      {PRESETS.map((p) => (
        <button
          key={p.label}
          onClick={() => apply(p.filter)}
          style={{
            fontFamily: "monospace",
            fontSize: "10px",
            letterSpacing: "0.06em",
            padding: "0.4rem 0.8rem",
            background: "rgba(11,11,12,0.82)",
            color: "rgba(255,255,255,0.72)",
            border: "1px solid rgba(255,255,255,0.12)",
            cursor: "pointer",
            textAlign: "left",
            backdropFilter: "blur(6px)",
          }}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
