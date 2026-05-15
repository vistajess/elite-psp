"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/Lightbox";
import { TOP } from "../shared";
import type { ModelConfig } from "@/lib/types";

export function MinimalGalleryBlock({ model }: { model: ModelConfig }) {
  const { gallery } = model;
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      {/* Header — accent top border, monumental name */}
      <section style={{ paddingTop: TOP }}>
        <div
          className="content-width pt-8 pb-12"
          style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 18%, transparent)" }}
        >
          <p
            className="font-sans uppercase mb-6"
            style={{
              fontSize: "9px",
              letterSpacing: "0.55em",
              color: "color-mix(in srgb, var(--color-accent) 55%, transparent)",
            }}
          >
            Gallery
          </p>
          <h1
            className="font-display font-light text-fg leading-none"
            style={{ fontSize: "clamp(4rem, 14vw, 11rem)", letterSpacing: "-0.03em" }}
          >
            {model.name}
          </h1>
        </div>
      </section>

      {/* Count line */}
      <div className="content-width flex justify-end pb-3">
        <p
          className="font-sans uppercase text-muted"
          style={{ fontSize: "9px", letterSpacing: "0.42em" }}
        >
          {String(gallery.length).padStart(2, "0")} Photos
        </p>
      </div>

      {/* Dense contact-sheet grid — the grid IS the design */}
      <div className="content-width" style={{ paddingBottom: "var(--spacing-section)" }}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-0.5">
          {gallery.map((photo, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="relative aspect-[4/5] overflow-hidden group"
              aria-label={photo.alt || `View photo ${i + 1}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt || `Gallery photo ${i + 1}`}
                fill
                className="object-cover object-top transition-all duration-500 group-hover:scale-[1.04] group-hover:brightness-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                priority={i < 4}
              />
              {/* Minimal hover: just a 1px accent top line */}
              <div
                className="absolute top-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"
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
