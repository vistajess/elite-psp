import Image from "next/image";
import { CTAButtons } from "@/components/CTAButtons";
import { BioRenderer } from "@/components/BioRenderer";
import { TOP, ROMAN } from "../shared";
import type { AboutBlockProps } from "../types";

function FramingLine() {
  return (
    <div
      className="absolute left-0 top-0 bottom-0 w-px pointer-events-none"
      style={{
        background:
          "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
        opacity: 0.25,
      }}
    />
  );
}

export function NoirAbout({ model, bioHtml }: AboutBlockProps) {
  const stats = [
    { label: "Based in",  value: model.city },
    { label: "Age",       value: String(model.age) },
    { label: "Languages", value: model.languages.join(", ") },
    { label: "Available", value: model.availability },
  ];

  return (
    <>
      {/* Header — framing line, italic title */}
      <section style={{ paddingTop: TOP, paddingBottom: "var(--spacing-section-sm)" }}>
        <div className="content-width">
          <div className="relative pl-8">
            <FramingLine />
            <p
              className="font-sans uppercase mb-4"
              style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
            >
              — About me
            </p>
            <h1
              className="font-display italic font-normal text-fg leading-tight"
              style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}
            >
              {model.name}
            </h1>
          </div>
        </div>
      </section>

      {/* Photo + Bio — 2-col */}
      <section className="section-pad pt-0">
        <div className="content-width">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">

            {/* Photo — slightly desaturated for atmospheric noir feel */}
            {model.gallery[0] && (
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={model.gallery[0].src}
                  alt={model.gallery[0].alt || model.name}
                  fill
                  className="object-cover object-top"
                  style={{ filter: "grayscale(40%) contrast(1.08) brightness(0.9)" }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                {/* Film-grain vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, transparent 50%, rgba(11,11,12,0.45) 100%)",
                  }}
                />
              </div>
            )}

            {/* Bio — dossier style */}
            <div className="flex flex-col justify-center">
              <div className="relative pl-8">
                <FramingLine />
                <p
                  className="font-sans uppercase mb-5"
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.42em",
                    color: "var(--color-accent)",
                  }}
                >
                  {ROMAN[0]}. Introduction
                </p>
                {bioHtml && (
                  <div className="prose-dark">
                    <BioRenderer html={bioHtml} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tagline — centered pull-out */}
      <section
        className="section-pad"
        style={{
          borderTop: "1px solid color-mix(in srgb, var(--color-accent) 10%, transparent)",
          borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 10%, transparent)",
        }}
      >
        <div className="content-width max-w-2xl">
          <div className="relative pl-8">
            <FramingLine />
            <p
              className="font-display italic font-light text-fg"
              style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)", lineHeight: 1.4 }}
            >
              &ldquo;{model.tagline}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Stats — Roman numerals, dossier rows */}
      <section className="section-pad">
        <div className="content-width">
          <div className="relative pl-8">
            <FramingLine />
            <p
              className="font-sans uppercase mb-8"
              style={{
                fontSize: "9px",
                letterSpacing: "0.55em",
                color: "var(--color-accent)",
              }}
            >
              {ROMAN[1]}. Details
            </p>
            <div className="space-y-5">
              {stats.map(({ label, value }, i) => (
                <div key={label} className="flex items-baseline gap-6 md:gap-10">
                  <span
                    className="font-display italic text-muted font-light flex-shrink-0"
                    style={{ fontSize: "1rem", minWidth: "2rem" }}
                  >
                    {ROMAN[i]}
                  </span>
                  <span
                    className="font-sans uppercase text-muted flex-shrink-0"
                    style={{ fontSize: "9px", letterSpacing: "0.3em", minWidth: "6rem" }}
                  >
                    {label}
                  </span>
                  <div
                    className="flex-1 h-px self-center"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--color-accent) 12%, transparent)",
                    }}
                  />
                  <span
                    className="font-display font-light text-fg flex-shrink-0"
                    style={{ fontSize: "1.1rem" }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA — atmospheric */}
      <section
        className="section-pad"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="content-width">
          <div className="relative pl-8">
            <FramingLine />
            <p
              className="font-sans uppercase mb-4"
              style={{
                fontSize: "9px",
                letterSpacing: "0.55em",
                color: "var(--color-accent)",
              }}
            >
              {ROMAN[2]}. Contact
            </p>
            <h2
              className="font-display italic font-normal text-fg mb-8"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
            >
              Make contact.
            </h2>
            <p className="text-muted font-sans mb-8 leading-relaxed" style={{ fontSize: "0.9375rem" }}>
              I respond to genuine inquiries within 24 hours.
            </p>
            <CTAButtons contact={model.contact} />
          </div>
        </div>
      </section>
    </>
  );
}
