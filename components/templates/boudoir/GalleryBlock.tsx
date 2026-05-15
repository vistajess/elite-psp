"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/Lightbox";
import { TOP } from "../shared";
import type { ModelConfig } from "@/lib/types";

const RATIOS = ["aspect-[3/4]", "aspect-[4/5]", "aspect-[2/3]", "aspect-[4/5]", "aspect-[3/4]"];

function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center gap-5 my-8">
      <div className="h-px flex-1 max-w-[100px]"
        style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 20%, transparent))" }} />
      <span style={{ color: "color-mix(in srgb, var(--color-accent) 30%, transparent)", fontSize: "8px" }}>◆</span>
      <div className="h-px flex-1 max-w-[100px]"
        style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 20%, transparent))" }} />
    </div>
  );
}

export function BoudoirGalleryBlock({ model }: { model: ModelConfig }) {
  const { gallery } = model;
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      {/* Centered ornamental header */}
      <section
        className="section-pad pb-10"
        style={{ backgroundColor: "var(--color-surface)", paddingTop: TOP }}
      >
        <div className="content-width max-w-2xl mx-auto text-center">
          <OrnamentalDivider />
          <p className="font-sans uppercase mb-4"
            style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}>
            Gallery
          </p>
          <h1 className="font-display italic font-light text-fg leading-tight mb-4"
            style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}>
            {model.name}
          </h1>
          <p className="font-sans text-muted" style={{ fontSize: "9px", letterSpacing: "0.3em" }}>
            {gallery.length} photographs
          </p>
          <OrnamentalDivider />
        </div>
      </section>

      {/* Centered 2-col masonry — intimate, contained */}
      <div
        className="mx-auto px-6"
        style={{ maxWidth: "860px", paddingBottom: "var(--spacing-section)" }}
      >
        <div className="columns-2 gap-3">
          {gallery.map((photo, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="block w-full mb-3 overflow-hidden group relative"
              aria-label={photo.alt || `View photo ${i + 1}`}
            >
              <div className={`relative ${RATIOS[i % RATIOS.length]}`}>
                <Image
                  src={photo.src}
                  alt={photo.alt || `Gallery photo ${i + 1}`}
                  fill
                  className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  sizes="(max-width: 860px) 45vw, 400px"
                  priority={i < 4}
                />
                {/* Soft boudoir hover overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(11,11,12,0.5) 0%, rgba(11,11,12,0.1) 60%, transparent 100%)" }}
                >
                  <span
                    className="font-display italic font-light"
                    style={{
                      fontSize: "clamp(2rem, 5vw, 3.5rem)",
                      color: "color-mix(in srgb, var(--color-fg) 55%, transparent)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                {/* Soft bottom fade */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 60%, transparent)" }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox gallery={gallery} index={active} onClose={() => setActive(null)} onChange={setActive} />
    </>
  );
}
