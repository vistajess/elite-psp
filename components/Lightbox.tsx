"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";

interface LightboxProps {
  gallery: { src: string; alt: string }[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

export function Lightbox({ gallery, index, onClose, onChange }: LightboxProps) {
  const prev = useCallback(() => {
    if (index === null) return;
    onChange((index - 1 + gallery.length) % gallery.length);
  }, [index, gallery.length, onChange]);

  const next = useCallback(() => {
    if (index === null) return;
    onChange((index + 1) % gallery.length);
  }, [index, gallery.length, onChange]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, prev, next]);

  useEffect(() => {
    document.body.style.overflow = index !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [index]);

  if (index === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ backgroundColor: "rgba(11,11,12,0.97)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
    >
      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 md:px-10 py-5"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-sans uppercase text-muted" style={{ fontSize: "9px", letterSpacing: "0.32em" }}>
          Gallery
        </p>
        <button
          className="w-9 h-9 flex items-center justify-center rounded-full border border-muted/30 text-muted hover:border-accent hover:text-fg transition-all duration-300"
          onClick={onClose}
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
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none"
          className="transition-transform duration-300 group-hover:-translate-x-1">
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
          key={index}
          src={gallery[index].src}
          alt={gallery[index].alt || `Photo ${index + 1}`}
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
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none"
          className="transition-transform duration-300 group-hover:translate-x-1">
          <line x1="5" y1="13" x2="21" y2="13" stroke="currentColor" strokeWidth="1" />
          <polyline points="15,7 21,13 15,19" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
      </button>

      {/* Bottom: caption + counter + dash nav */}
      <div
        className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-3 pb-7 px-8"
        onClick={(e) => e.stopPropagation()}
      >
        {gallery[index].alt && (
          <p className="font-sans text-muted text-center max-w-sm"
            style={{ fontSize: "10px", letterSpacing: "0.08em" }}>
            {gallery[index].alt}
          </p>
        )}
        <p className="font-sans uppercase text-muted" style={{ fontSize: "9px", letterSpacing: "0.3em" }}>
          <span style={{ color: "var(--color-accent)" }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          {" — "}
          {String(gallery.length).padStart(2, "0")}
        </p>
        <div className="flex items-center gap-2">
          {gallery.map((_, i) => (
            <button
              key={i}
              onClick={() => onChange(i)}
              className="h-5 flex items-center"
              aria-label={`Go to photo ${i + 1}`}
            >
              <div
                className="h-px transition-all duration-300"
                style={{
                  width: i === index ? "20px" : "4px",
                  backgroundColor: i === index ? "var(--color-accent)" : "rgba(154,154,154,0.3)",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
