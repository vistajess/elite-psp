"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/Lightbox";
import { TOP } from "../shared";
import type { ModelConfig } from "@/lib/types";

function toRoman(n: number): string {
  const vals = [10, 9, 5, 4, 1];
  const syms = ["X", "IX", "V", "IV", "I"];
  let result = "";
  for (let i = 0; i < vals.length; i++) {
    while (n >= vals[i]) { result += syms[i]; n -= vals[i]; }
  }
  return result;
}

export function NoirGalleryBlock({ model }: { model: ModelConfig }) {
  const { gallery } = model;
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      {/* Header — framing line, italic name */}
      <section style={{ paddingTop: TOP, paddingBottom: "var(--spacing-section-sm)" }}>
        <div className="content-width">
          <div className="relative pl-8">
            <div
              className="absolute left-0 top-0 bottom-0 w-px pointer-events-none"
              style={{
                background: "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
                opacity: 0.25,
              }}
            />
            <p className="font-sans uppercase mb-4"
              style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
              — Gallery
            </p>
            <h1 className="font-display italic font-normal text-fg leading-tight"
              style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}>
              {model.name}
            </h1>
          </div>
        </div>
      </section>

      {/* Count line */}
      <div className="content-width flex items-center gap-4 mb-6"
        style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 12%, transparent)", paddingTop: "1.25rem" }}>
        <div className="relative pl-8">
          <div className="absolute left-0 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(to bottom, var(--color-accent), transparent)", opacity: 0.18 }} />
          <p className="font-sans uppercase text-muted" style={{ fontSize: "9px", letterSpacing: "0.35em" }}>
            {gallery.length} photographs
          </p>
        </div>
      </div>

      {/* 2-col grid — slightly desaturated, Roman numeral overlays */}
      <div className="content-width" style={{ paddingBottom: "var(--spacing-section)" }}>
        <div className="grid grid-cols-2 gap-2">
          {gallery.map((photo, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="relative aspect-[3/4] overflow-hidden group"
              aria-label={photo.alt || `View photo ${i + 1}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt || `Gallery photo ${i + 1}`}
                fill
                className="object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ filter: "grayscale(30%) contrast(1.06) brightness(0.92)" }}
                sizes="(max-width: 768px) 50vw, 50vw"
                priority={i < 2}
              />
              {/* Hover: fade to color + Roman numeral overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgba(11,11,12,0.78) 0%, rgba(11,11,12,0.08) 55%, transparent 100%)" }}
              />
              {/* Color bleed on hover via an unfiltered duplicate — done via filter transition */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ mixBlendMode: "color", backgroundColor: "transparent" }}
              />

              {/* Roman numeral */}
              <div className="absolute inset-0 flex items-end justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none">
                <span
                  className="font-display italic font-light leading-none"
                  style={{
                    fontSize: "clamp(1.75rem, 4vw, 3rem)",
                    color: "color-mix(in srgb, var(--color-fg) 65%, transparent)",
                  }}
                >
                  {toRoman(i + 1)}
                </span>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"
                  style={{ color: "var(--color-accent)", flexShrink: 0 }}>
                  <circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" strokeWidth="1" />
                  <line x1="3.5" y1="6.5" x2="9.5" y2="6.5" stroke="currentColor" strokeWidth="1" />
                  <line x1="6.5" y1="3.5" x2="6.5" y2="9.5" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>

              {/* Accent bottom line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                style={{ backgroundColor: "var(--color-accent)" }}
              />
            </button>
          ))}
        </div>
      </div>

      <Lightbox gallery={gallery} index={active} onClose={() => setActive(null)} onChange={setActive} />
    </>
  );
}
