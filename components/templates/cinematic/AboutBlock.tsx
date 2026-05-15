import Image from "next/image";
import { CTAButtons } from "@/components/CTAButtons";
import { BioRenderer } from "@/components/BioRenderer";
import { TOP } from "../shared";
import type { AboutBlockProps } from "../types";

export function CinematicAbout({ model, bioHtml }: AboutBlockProps) {
  const stats = [
    { label: "Based in",  value: model.city },
    { label: "Age",       value: String(model.age) },
    { label: "Languages", value: model.languages.join(", ") },
    { label: "Available", value: model.availability },
  ];

  return (
    <>
      {/* Mobile header (hidden on md+, replaced by the side-by-side layout) */}
      <div
        className="md:hidden section-pad pb-8"
        style={{ paddingTop: TOP }}
      >
        <p
          className="font-sans uppercase mb-3"
          style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}
        >
          About me
        </p>
        <h1
          className="font-display italic font-normal text-fg leading-tight"
          style={{ fontSize: "clamp(2.5rem, 12vw, 4rem)" }}
        >
          {model.name}
        </h1>
      </div>

      {/* Main: full-height split — photo left, content right */}
      <div
        className="flex flex-col md:flex-row"
        style={{ minHeight: "calc(100vh - clamp(4rem, 10vh, 6rem))" }}
      >
        {/* Left: photo panel */}
        {model.gallery[0] && (
          <div
            className="relative w-full md:w-[55%] flex-shrink-0 min-h-[65vw] md:min-h-0"
            style={{ paddingTop: "clamp(0px, 0px, 0px)" }}
          >
            <Image
              src={model.gallery[0].src}
              alt={model.gallery[0].alt || model.name}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 55vw"
              priority
            />
            {/* Right-edge fade into content panel */}
            <div
              className="absolute inset-0 hidden md:block pointer-events-none"
              style={{
                background:
                  "linear-gradient(to right, transparent 65%, rgba(11,11,12,0.85) 100%)",
              }}
            />
            {/* Bottom fade for mobile */}
            <div
              className="absolute inset-0 md:hidden pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 60%, rgba(11,11,12,0.9) 100%)",
              }}
            />
          </div>
        )}

        {/* Right: content panel */}
        <div
          className="flex-1 flex flex-col justify-center px-8 py-12 md:px-14 md:py-20"
          style={{ paddingTop: "clamp(3rem, 8vw, 5rem)" }}
        >
          {/* Desktop header (hidden on mobile) */}
          <div className="hidden md:block mb-10" style={{ paddingTop: TOP }}>
            <p
              className="font-display font-normal leading-none select-none mb-5"
              style={{
                fontSize: "clamp(3rem, 5vw, 5rem)",
                color: "color-mix(in srgb, var(--color-accent) 6%, transparent)",
                lineHeight: 0.88,
              }}
            >
              01
            </p>
            <p
              className="font-sans uppercase mb-3"
              style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}
            >
              About me
            </p>
            <h1
              className="font-display italic font-normal text-fg leading-tight"
              style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}
            >
              {model.name}
            </h1>
          </div>

          {/* Tagline */}
          <p
            className="font-display italic font-light mb-6"
            style={{
              fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
              lineHeight: 1.45,
              color: "color-mix(in srgb, var(--color-fg) 70%, var(--color-accent))",
            }}
          >
            {model.tagline}
          </p>

          {/* Thin separator */}
          <div
            className="mb-6"
            style={{
              height: "1px",
              backgroundColor: "color-mix(in srgb, var(--color-accent) 18%, transparent)",
            }}
          />

          {/* Bio */}
          {bioHtml && (
            <div className="prose-dark mb-10">
              <BioRenderer html={bioHtml} />
            </div>
          )}

          {/* Stats — stacked rows with top borders */}
          <div className="mb-10 space-y-0">
            {stats.map(({ label, value }) => (
              <div
                key={label}
                className="flex items-center justify-between py-4"
                style={{
                  borderTop: "1px solid color-mix(in srgb, var(--color-accent) 12%, transparent)",
                }}
              >
                <span
                  className="font-sans uppercase text-muted"
                  style={{ fontSize: "9px", letterSpacing: "0.28em" }}
                >
                  {label}
                </span>
                <span
                  className="font-display font-light text-fg"
                  style={{ fontSize: "1.1rem" }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>

          <CTAButtons contact={model.contact} />
        </div>
      </div>
    </>
  );
}
