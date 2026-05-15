"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import type { ModelConfig } from "@/lib/types";

const RATIOS = [
  "aspect-[3/4]",
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-[2/3]",
  "aspect-[4/5]",
];

export function GalleryGrid({ gallery }: { gallery: ModelConfig["gallery"] }) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const prev = useCallback(
    () => setLightbox((i) => (i !== null ? (i - 1 + gallery.length) % gallery.length : null)),
    [gallery.length],
  );
  const next = useCallback(
    () => setLightbox((i) => (i !== null ? (i + 1) % gallery.length : null)),
    [gallery.length],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, close, prev, next]);

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  return (
    <>
      {/* Masonry grid */}
      <div className="columns-2 md:columns-3 gap-2 md:gap-3">
        {gallery.map((photo, i) => (
          <button
            key={i}
            onClick={() => setLightbox(i)}
            className="block w-full mb-2 md:mb-3 overflow-hidden group"
            aria-label={photo.alt || `View photo ${i + 1}`}
          >
            <div className={`relative ${RATIOS[i % RATIOS.length]}`}>
              <Image
                src={photo.src}
                alt={photo.alt || `Gallery photo ${i + 1}`}
                fill
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />

              {/* Hover gradient overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none flex flex-col justify-end p-3 md:p-4"
                style={{
                  background:
                    "linear-gradient(to top, rgba(11,11,12,0.72) 0%, rgba(11,11,12,0.12) 55%, transparent 100%)",
                }}
              >
                <div className="flex items-end justify-between">
                  <span
                    className="font-display font-light leading-none"
                    style={{
                      fontSize: "clamp(1.25rem, 3vw, 1.875rem)",
                      color: "var(--color-fg)",
                      opacity: 0.8,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {/* Plus/expand icon */}
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 13 13"
                    fill="none"
                    style={{ color: "var(--color-accent)", flexShrink: 0 }}
                  >
                    <circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" strokeWidth="1" />
                    <line x1="3.5" y1="6.5" x2="9.5" y2="6.5" stroke="currentColor" strokeWidth="1" />
                    <line x1="6.5" y1="3.5" x2="6.5" y2="9.5" stroke="currentColor" strokeWidth="1" />
                  </svg>
                </div>
              </div>

              {/* Accent bottom line reveal */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ backgroundColor: "var(--color-accent)" }}
              />
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ backgroundColor: "rgba(11,11,12,0.97)" }}
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
        >
          {/* Top bar */}
          <div
            className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 md:px-10 py-5"
            onClick={(e) => e.stopPropagation()}
          >
            <p
              className="font-sans uppercase text-muted"
              style={{ fontSize: "9px", letterSpacing: "0.32em" }}
            >
              Gallery
            </p>
            <button
              className="w-9 h-9 flex items-center justify-center rounded-full border border-muted/30 text-muted hover:border-accent hover:text-fg transition-all duration-300"
              onClick={close}
              aria-label="Close lightbox"
            >
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <line x1="1" y1="1" x2="10" y2="10" stroke="currentColor" strokeWidth="1.5" />
                <line x1="10" y1="1" x2="1" y2="10" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>

          {/* Prev */}
          <button
            className="absolute left-3 md:left-7 group text-muted hover:text-fg transition-colors duration-300 p-4"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous photo"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            >
              <line x1="21" y1="13" x2="5" y2="13" stroke="currentColor" strokeWidth="1" />
              <polyline points="11,7 5,13 11,19" stroke="currentColor" strokeWidth="1" fill="none" />
            </svg>
          </button>

          {/* Main image */}
          <div
            className="relative max-w-[85vw]"
            style={{ height: "68vh", width: "calc(68vh * 3 / 4)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={lightbox}
              src={gallery[lightbox].src}
              alt={gallery[lightbox].alt || `Gallery photo ${lightbox + 1}`}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 90vw, 60vw"
              priority
            />
          </div>

          {/* Next */}
          <button
            className="absolute right-3 md:right-7 group text-muted hover:text-fg transition-colors duration-300 p-4"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next photo"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <line x1="5" y1="13" x2="21" y2="13" stroke="currentColor" strokeWidth="1" />
              <polyline points="15,7 21,13 15,19" stroke="currentColor" strokeWidth="1" fill="none" />
            </svg>
          </button>

          {/* Bottom: caption + counter + dot nav */}
          <div
            className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-3 pb-7 px-8"
            onClick={(e) => e.stopPropagation()}
          >
            {gallery[lightbox].alt && (
              <p
                className="font-sans text-muted text-center max-w-sm"
                style={{ fontSize: "10px", letterSpacing: "0.08em" }}
              >
                {gallery[lightbox].alt}
              </p>
            )}

            <p
              className="font-sans uppercase text-muted"
              style={{ fontSize: "9px", letterSpacing: "0.3em" }}
            >
              <span style={{ color: "var(--color-accent)" }}>
                {String(lightbox + 1).padStart(2, "0")}
              </span>
              {" — "}
              {String(gallery.length).padStart(2, "0")}
            </p>

            {/* Dash nav strip */}
            <div className="flex items-center gap-2">
              {gallery.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setLightbox(i)}
                  className="h-5 flex items-center"
                  aria-label={`Go to photo ${i + 1}`}
                >
                  <div
                    className="h-px transition-all duration-300"
                    style={{
                      width: i === lightbox ? "20px" : "4px",
                      backgroundColor:
                        i === lightbox ? "var(--color-accent)" : "rgba(154,154,154,0.3)",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
