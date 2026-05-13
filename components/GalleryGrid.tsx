"use client";

import { useState } from "react";
import Image from "next/image";
import type { ModelConfig } from "@/lib/types";

export function GalleryGrid({ gallery }: { gallery: ModelConfig["gallery"] }) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = () => setLightbox(null);
  const prev = () =>
    setLightbox((i) => (i !== null ? (i - 1 + gallery.length) % gallery.length : null));
  const next = () =>
    setLightbox((i) => (i !== null ? (i + 1) % gallery.length : null));

  return (
    <>
      {/* Grid */}
      <div className="columns-2 md:columns-3 gap-3">
        {gallery.map((photo, i) => (
          <button
            key={i}
            onClick={() => setLightbox(i)}
            className="block w-full mb-3 overflow-hidden group"
            aria-label={`View photo ${i + 1}`}
          >
            <div className="relative aspect-3/4">
              <Image
                src={photo.src}
                alt={photo.alt || `Gallery photo ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: "rgba(11,11,12,0.95)" }}
          onClick={close}
        >
          {/* Close */}
          <button
            className="absolute top-5 right-5 text-muted hover:text-fg transition-colors text-2xl leading-none"
            onClick={close}
            aria-label="Close"
          >
            ×
          </button>

          {/* Prev */}
          <button
            className="absolute left-4 text-muted hover:text-fg transition-colors p-4"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
          >
            ←
          </button>

          {/* Image */}
          <div
            className="relative max-h-[90vh] max-w-[90vw] w-auto"
            onClick={(e) => e.stopPropagation()}
            style={{ aspectRatio: "3 / 4", height: "90vh" }}
          >
            <Image
              src={gallery[lightbox].src}
              alt={gallery[lightbox].alt || `Gallery photo ${lightbox + 1}`}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>

          {/* Next */}
          <button
            className="absolute right-4 text-muted hover:text-fg transition-colors p-4"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
          >
            →
          </button>

          {/* Counter */}
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs text-muted uppercase tracking-[0.15em]">
            {lightbox + 1} / {gallery.length}
          </p>
        </div>
      )}
    </>
  );
}
