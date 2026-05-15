"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/Lightbox";
import type { ModelConfig } from "@/lib/types";

export function CinematicGalleryBlock({ model }: { model: ModelConfig }) {
  const { gallery } = model;
  const [active, setActive] = useState<number | null>(null);

  const hero = gallery[0];
  const rest = gallery.slice(1);

  return (
    <>
      {/* Full-bleed hero — gallery[0] with cinematic overlay */}
      {hero && (
        <button
          className="relative w-full overflow-hidden group block"
          style={{ aspectRatio: "21 / 9", minHeight: "clamp(240px, 45vw, 640px)" }}
          onClick={() => setActive(0)}
          aria-label={hero.alt || "View hero photo"}
        >
          <Image
            src={hero.src}
            alt={hero.alt || `${model.name} — gallery`}
            fill
            className="object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            sizes="100vw"
            priority
          />
          {/* Cinematic gradient — diagonal */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(11,11,12,0.92) 0%, rgba(11,11,12,0.6) 28%, rgba(11,11,12,0.15) 60%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(11,11,12,0.7) 0%, transparent 45%)" }}
          />

          {/* Label overlay — bottom left */}
          <div className="absolute bottom-0 left-0 right-0 pb-10 md:pb-14">
            <div className="content-width">
              <p
                className="font-display font-normal leading-none select-none mb-3"
                style={{
                  fontSize: "clamp(3rem, 6vw, 5.5rem)",
                  color: "color-mix(in srgb, var(--color-accent) 7%, transparent)",
                  lineHeight: 0.88,
                }}
              >
                01
              </p>
              <p className="font-sans uppercase mb-2"
                style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}>
                Gallery
              </p>
              <h1 className="font-display italic font-normal text-fg leading-none"
                style={{ fontSize: "clamp(2rem, 4.5vw, 4rem)" }}>
                {model.name}
              </h1>
            </div>
          </div>

          {/* Reveal indicator */}
          <div className="absolute top-1/2 right-12 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none"
              style={{ color: "var(--color-accent)" }}>
              <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="1" />
              <line x1="12" y1="20" x2="28" y2="20" stroke="currentColor" strokeWidth="1" />
              <line x1="20" y1="12" x2="20" y2="28" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </button>
      )}

      {/* Photo count strip */}
      <div className="content-width flex items-center justify-between py-4"
        style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 12%, transparent)" }}>
        <p className="font-sans uppercase text-muted" style={{ fontSize: "9px", letterSpacing: "0.3em" }}>
          Selected Works
        </p>
        <p className="font-sans uppercase text-muted" style={{ fontSize: "9px", letterSpacing: "0.3em" }}>
          {gallery.length} Photos
        </p>
      </div>

      {/* 3-col grid for remaining */}
      {rest.length > 0 && (
        <div className="content-width mt-4" style={{ paddingBottom: "var(--spacing-section)" }}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {rest.map((photo, i) => {
              const globalIdx = i + 1;
              return (
                <button
                  key={globalIdx}
                  onClick={() => setActive(globalIdx)}
                  className="relative aspect-[3/4] overflow-hidden group"
                  aria-label={photo.alt || `View photo ${globalIdx + 1}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt || `Gallery photo ${globalIdx + 1}`}
                    fill
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  {/* Numbered overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                    style={{ background: "linear-gradient(to top, rgba(11,11,12,0.75) 0%, rgba(11,11,12,0.1) 50%, transparent 100%)" }}
                  >
                    <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-4">
                      <p
                        className="font-display italic font-normal leading-none"
                        style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)", color: "color-mix(in srgb, var(--color-fg) 22%, transparent)" }}
                      >
                        {String(globalIdx + 1).padStart(2, "0")}
                      </p>
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none"
                        style={{ color: "var(--color-accent)", flexShrink: 0 }}>
                        <circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" strokeWidth="1" />
                        <line x1="3.5" y1="6.5" x2="9.5" y2="6.5" stroke="currentColor" strokeWidth="1" />
                        <line x1="6.5" y1="3.5" x2="6.5" y2="9.5" stroke="currentColor" strokeWidth="1" />
                      </svg>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <Lightbox gallery={gallery} index={active} onClose={() => setActive(null)} onChange={setActive} />
    </>
  );
}
