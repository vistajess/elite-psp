"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/Lightbox";
import { TOP } from "../shared";
import type { ModelConfig } from "@/lib/types";

const RATIOS = ["aspect-[3/4]", "aspect-[4/5]", "aspect-[3/4]", "aspect-[2/3]", "aspect-[4/5]"];

export function EditorialGalleryBlock({ model }: { model: ModelConfig }) {
  const { gallery } = model;
  const [active, setActive] = useState<number | null>(null);

  // First 3 images → featured spread; rest → masonry
  const featured = gallery.slice(0, 3);
  const rest = gallery.slice(3);

  return (
    <>
      {/* Header */}
      <section
        className="section-pad pb-10"
        style={{ backgroundColor: "var(--color-surface)", paddingTop: TOP }}
      >
        <div className="content-width relative">
          <p
            className="absolute right-0 top-0 font-display font-light leading-none select-none pointer-events-none hidden md:block"
            style={{
              fontSize: "clamp(5rem, 10vw, 9rem)",
              color: "color-mix(in srgb, var(--color-accent) 5%, transparent)",
              lineHeight: 0.88,
            }}
          >
            03
          </p>
          <p className="font-sans uppercase mb-4"
            style={{ fontSize: "9px", letterSpacing: "0.32em", color: "var(--color-accent)" }}>
            Gallery
          </p>
          <h1 className="font-display font-light text-fg leading-tight"
            style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}>
            {model.name}
          </h1>
          <div className="w-10 h-px mt-6" style={{ backgroundColor: "var(--color-accent)", opacity: 0.38 }} />
        </div>
      </section>

      {/* Meta bar */}
      <div className="content-width">
        <div className="flex items-center justify-between py-5"
          style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 15%, transparent)" }}>
          <p className="font-sans uppercase text-muted" style={{ fontSize: "9px", letterSpacing: "0.3em" }}>
            Selected Works
          </p>
          <p className="font-sans uppercase text-muted" style={{ fontSize: "9px", letterSpacing: "0.3em" }}>
            {gallery.length} Photos
          </p>
        </div>
      </div>

      {/* Featured spread: large left + 2 stacked right */}
      {featured.length > 0 && (
        <div className="content-width mt-8">
          <div
            className="grid grid-cols-3 gap-2"
            style={{ height: "clamp(220px, 38vw, 560px)" }}
          >
            {/* Large image */}
            <button
              className="col-span-2 relative overflow-hidden group"
              onClick={() => setActive(0)}
              aria-label={featured[0]?.alt || "View photo 1"}
            >
              {featured[0] && (
                <>
                  <Image
                    src={featured[0].src}
                    alt={featured[0].alt || "Gallery photo 1"}
                    fill
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 67vw, 800px"
                    priority
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: "linear-gradient(to top, rgba(11,11,12,0.65) 0%, transparent 55%)" }}
                  >
                    <p
                      className="absolute bottom-4 left-5 font-display font-light leading-none"
                      style={{ fontSize: "3rem", color: "color-mix(in srgb, var(--color-fg) 18%, transparent)" }}
                    >
                      01
                    </p>
                  </div>
                  <div
                    className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                    style={{ backgroundColor: "var(--color-accent)" }}
                  />
                </>
              )}
            </button>

            {/* 2 stacked */}
            <div className="flex flex-col gap-2 min-h-0">
              {[1, 2].map((pos) => (
                <button
                  key={pos}
                  className="flex-1 min-h-0 relative overflow-hidden group"
                  onClick={() => setActive(pos)}
                  aria-label={featured[pos]?.alt || `View photo ${pos + 1}`}
                  disabled={!featured[pos]}
                >
                  {featured[pos] && (
                    <>
                      <Image
                        src={featured[pos].src}
                        alt={featured[pos].alt || `Gallery photo ${pos + 1}`}
                        fill
                        className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 33vw, 400px"
                      />
                      <div
                        className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                        style={{ backgroundColor: "var(--color-accent)" }}
                      />
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Masonry grid for remaining images */}
      {rest.length > 0 && (
        <div className="content-width mt-2" style={{ paddingBottom: "var(--spacing-section)" }}>
          <div className="columns-2 md:columns-3 gap-2">
            {rest.map((photo, i) => {
              const globalIdx = i + 3;
              return (
                <button
                  key={globalIdx}
                  onClick={() => setActive(globalIdx)}
                  className="block w-full mb-2 overflow-hidden group"
                  aria-label={photo.alt || `View photo ${globalIdx + 1}`}
                >
                  <div className={`relative ${RATIOS[i % RATIOS.length]}`}>
                    <Image
                      src={photo.src}
                      alt={photo.alt || `Gallery photo ${globalIdx + 1}`}
                      fill
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none flex flex-col justify-end p-3"
                      style={{ background: "linear-gradient(to top, rgba(11,11,12,0.68) 0%, transparent 60%)" }}
                    >
                      <span className="font-display font-light leading-none"
                        style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "color-mix(in srgb, var(--color-fg) 20%, transparent)" }}>
                        {String(globalIdx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div
                      className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                      style={{ backgroundColor: "var(--color-accent)" }}
                    />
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
