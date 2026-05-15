import Image from "next/image";
import { CTAButtons } from "@/components/CTAButtons";
import { BioRenderer } from "@/components/BioRenderer";
import { TOP } from "../shared";
import type { AboutBlockProps } from "../types";

export function CoutureAbout({ model, bioHtml }: AboutBlockProps) {
  const stats = [
    { label: "Based in",  value: model.city },
    { label: "Age",       value: String(model.age) },
    { label: "Languages", value: model.languages.join(", ") },
    { label: "Available", value: model.availability },
  ];

  // Left-side padding matches CouturePageHeader
  const px = "max(1.5rem, calc(50vw - 600px))";

  return (
    <>
      {/* Hero: name left bleeds to edge, photo bleeds right */}
      <section
        style={{
          paddingTop: TOP,
          paddingLeft: px,
          paddingRight: 0,
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-[1fr_42%] items-stretch">
          {/* Left: label + name + tagline */}
          <div
            className="flex flex-col justify-end py-12 pr-12 md:pr-20"
            style={{
              borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
            }}
          >
            <p
              className="font-sans uppercase mb-5"
              style={{
                fontSize: "9px",
                letterSpacing: "0.6em",
                color: "color-mix(in srgb, var(--color-accent) 38%, transparent)",
              }}
            >
              About me
            </p>
            <h1
              className="font-display font-light text-fg leading-none mb-8"
              style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", letterSpacing: "-0.04em" }}
            >
              {model.name}
            </h1>
            <p
              className="font-sans text-muted leading-relaxed"
              style={{ fontSize: "0.9rem", maxWidth: "32rem" }}
            >
              {model.tagline}
            </p>
          </div>

          {/* Right: photo bleeding to viewport edge, no right padding */}
          {model.gallery[0] && (
            <div className="relative min-h-[65vw] md:min-h-0 overflow-hidden">
              <Image
                src={model.gallery[0].src}
                alt={model.gallery[0].alt || model.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 42vw"
                priority
              />
              {/* Left-edge fade */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to right, rgba(11,11,12,0.4) 0%, transparent 30%)",
                }}
              />
            </div>
          )}
        </div>
      </section>

      {/* Bio + Stats with dot leaders */}
      <section
        className="section-pad"
        style={{
          paddingLeft: px,
          paddingRight: px,
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-16 md:gap-24 items-start">

          {/* Bio */}
          <div>
            {bioHtml && (
              <div className="prose-dark">
                <BioRenderer html={bioHtml} />
              </div>
            )}
          </div>

          {/* Stats with dot leaders */}
          <div className="space-y-5">
            <p
              className="font-sans uppercase mb-6"
              style={{
                fontSize: "9px",
                letterSpacing: "0.5em",
                color: "color-mix(in srgb, var(--color-accent) 40%, transparent)",
              }}
            >
              Details
            </p>
            {stats.map(({ label, value }) => (
              <div key={label} className="flex items-end gap-2">
                <span
                  className="font-sans uppercase text-muted whitespace-nowrap"
                  style={{ fontSize: "9px", letterSpacing: "0.22em" }}
                >
                  {label}
                </span>
                <span
                  className="flex-1 mb-0.5"
                  style={{
                    borderBottom:
                      "1px dotted color-mix(in srgb, var(--color-accent) 20%, transparent)",
                    minWidth: "1rem",
                  }}
                />
                <span
                  className="font-sans text-fg whitespace-nowrap"
                  style={{ fontSize: "0.875rem" }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — full-width band */}
      <section
        style={{
          paddingLeft: px,
          paddingRight: px,
          paddingTop: "var(--spacing-section)",
          paddingBottom: "var(--spacing-section)",
          borderTop: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
        }}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <p
              className="font-sans uppercase mb-4"
              style={{
                fontSize: "9px",
                letterSpacing: "0.6em",
                color: "color-mix(in srgb, var(--color-accent) 38%, transparent)",
              }}
            >
              Enquiries
            </p>
            <h2
              className="font-display font-light text-fg leading-none"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.03em" }}
            >
              Let&apos;s create something together.
            </h2>
          </div>
          <div className="flex-shrink-0">
            <CTAButtons contact={model.contact} />
          </div>
        </div>
      </section>
    </>
  );
}
