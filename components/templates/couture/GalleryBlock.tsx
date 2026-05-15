"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/Lightbox";
import { TOP } from "../shared";
import type { ModelConfig } from "@/lib/types";

// Build alternating lookbook blocks: [large-left, 2-stacked-right] then [2-stacked-left, large-right]
function buildBlocks(total: number) {
  const blocks: { large: number; sm1: number; sm2: number; largeLeft: boolean }[] = [];
  let i = 0;
  let g = 0;
  while (i + 2 < total) {
    const largeLeft = g % 2 === 0;
    blocks.push({
      large: largeLeft ? i : i + 2,
      sm1:   largeLeft ? i + 1 : i,
      sm2:   largeLeft ? i + 2 : i + 1,
      largeLeft,
    });
    i += 3;
    g++;
  }
  return { blocks, remainStart: i };
}

export function CoutureGalleryBlock({ model }: { model: ModelConfig }) {
  const { gallery } = model;
  const [active, setActive] = useState<number | null>(null);

  const px = "max(1.5rem, calc(50vw - 600px))";
  const { blocks, remainStart } = buildBlocks(gallery.length);
  const remaining = gallery.slice(remainStart);

  return (
    <>
      {/* Header — edge-to-edge, label + name */}
      <section
        style={{
          paddingTop: TOP,
          paddingBottom: "var(--spacing-section-sm)",
          paddingLeft: px,
          paddingRight: px,
          borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
        }}
      >
        <div className="flex items-end justify-between gap-8">
          <div>
            <p className="font-sans uppercase mb-5"
              style={{ fontSize: "9px", letterSpacing: "0.6em", color: "color-mix(in srgb, var(--color-accent) 38%, transparent)" }}>
              Gallery
            </p>
            <h1 className="font-display font-light text-fg leading-none"
              style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", letterSpacing: "-0.04em" }}>
              {model.name}
            </h1>
          </div>
          <p className="font-sans uppercase text-muted flex-shrink-0 mb-2"
            style={{ fontSize: "9px", letterSpacing: "0.4em" }}>
            {gallery.length} Works
          </p>
        </div>
      </section>

      {/* Lookbook blocks — edge-to-edge, no outer padding */}
      <div style={{ paddingBottom: "var(--spacing-section)" }}>
        {blocks.map(({ large, sm1, sm2, largeLeft }, g) => (
          <div
            key={g}
            className="grid grid-cols-3 mb-0.5"
            style={{
              height: "clamp(220px, 34vw, 500px)",
              gap: "2px",
            }}
          >
            {largeLeft ? (
              <>
                {/* Large left */}
                <button
                  className="col-span-2 relative overflow-hidden group"
                  onClick={() => setActive(large)}
                  aria-label={gallery[large]?.alt || `View photo ${large + 1}`}
                >
                  {gallery[large] && (
                    <>
                      <Image src={gallery[large].src} alt={gallery[large].alt} fill
                        className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                        sizes="67vw" priority={g === 0} />
                      <div className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                        style={{ backgroundColor: "var(--color-accent)" }} />
                    </>
                  )}
                </button>
                {/* 2 stacked right */}
                <div className="flex flex-col gap-0.5">
                  {[sm1, sm2].map((idx) => (
                    <button key={idx}
                      className="flex-1 min-h-0 relative overflow-hidden group"
                      onClick={() => setActive(idx)}
                      aria-label={gallery[idx]?.alt || `View photo ${idx + 1}`}
                    >
                      {gallery[idx] && (
                        <>
                          <Image src={gallery[idx].src} alt={gallery[idx].alt} fill
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                            sizes="33vw" />
                          <div className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                            style={{ backgroundColor: "var(--color-accent)" }} />
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                {/* 2 stacked left */}
                <div className="flex flex-col gap-0.5">
                  {[sm1, sm2].map((idx) => (
                    <button key={idx}
                      className="flex-1 min-h-0 relative overflow-hidden group"
                      onClick={() => setActive(idx)}
                      aria-label={gallery[idx]?.alt || `View photo ${idx + 1}`}
                    >
                      {gallery[idx] && (
                        <>
                          <Image src={gallery[idx].src} alt={gallery[idx].alt} fill
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                            sizes="33vw" />
                          <div className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                            style={{ backgroundColor: "var(--color-accent)" }} />
                        </>
                      )}
                    </button>
                  ))}
                </div>
                {/* Large right */}
                <button
                  className="col-span-2 relative overflow-hidden group"
                  onClick={() => setActive(large)}
                  aria-label={gallery[large]?.alt || `View photo ${large + 1}`}
                >
                  {gallery[large] && (
                    <>
                      <Image src={gallery[large].src} alt={gallery[large].alt} fill
                        className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                        sizes="67vw" />
                      <div className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                        style={{ backgroundColor: "var(--color-accent)" }} />
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        ))}

        {/* Remaining images — 3-col, edge-to-edge */}
        {remaining.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-0.5 mt-0.5">
            {remaining.map((photo, i) => {
              const globalIdx = remainStart + i;
              return (
                <button
                  key={globalIdx}
                  className="relative aspect-[3/4] overflow-hidden group"
                  onClick={() => setActive(globalIdx)}
                  aria-label={photo.alt || `View photo ${globalIdx + 1}`}
                >
                  <Image src={photo.src} alt={photo.alt} fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 50vw, 33vw" />
                  <div className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                    style={{ backgroundColor: "var(--color-accent)" }} />
                </button>
              );
            })}
          </div>
        )}
      </div>

      <Lightbox gallery={gallery} index={active} onClose={() => setActive(null)} onChange={setActive} />
    </>
  );
}
