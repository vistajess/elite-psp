import Image from "next/image";
import { CTAButtons } from "@/components/CTAButtons";
import { BioRenderer } from "@/components/BioRenderer";
import { TOP } from "../shared";
import type { AboutBlockProps } from "../types";

function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center gap-5 my-2">
      <div
        className="h-px flex-1 max-w-[120px]"
        style={{
          background:
            "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 22%, transparent))",
        }}
      />
      <span
        style={{
          color: "color-mix(in srgb, var(--color-accent) 35%, transparent)",
          fontSize: "8px",
        }}
      >
        ◆
      </span>
      <div
        className="h-px flex-1 max-w-[120px]"
        style={{
          background:
            "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 22%, transparent))",
        }}
      />
    </div>
  );
}

export function BoudoirAbout({ model, bioHtml }: AboutBlockProps) {
  const stats = [
    { label: "Based in",  value: model.city },
    { label: "Age",       value: String(model.age) },
    { label: "Languages", value: model.languages.join(", ") },
    { label: "Available", value: model.availability },
  ];

  return (
    <>
      {/* Header — centered, ornamental, surface bg */}
      <section
        className="section-pad pb-0"
        style={{ backgroundColor: "var(--color-surface)", paddingTop: TOP }}
      >
        <div className="content-width max-w-2xl mx-auto text-center">
          <OrnamentalDivider />
          <p
            className="font-sans uppercase mt-6 mb-4"
            style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
          >
            About me
          </p>
          <h1
            className="font-display italic font-light text-fg leading-tight mb-6"
            style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}
          >
            {model.name}
          </h1>
          <OrnamentalDivider />
        </div>

        {/* Portrait — centered, emerges from header into page */}
        {model.gallery[0] && (
          <div className="content-width max-w-xs mx-auto mt-10 relative">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={model.gallery[0].src}
                alt={model.gallery[0].alt || model.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 80vw, 320px"
                priority
              />
              {/* Soft bottom vignette */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, rgba(11,11,12,0.35) 0%, transparent 50%)",
                }}
              />
            </div>
          </div>
        )}
      </section>

      {/* Bio — centered, generous space */}
      <section className="section-pad">
        <div className="content-width max-w-xl mx-auto text-center">
          {/* Tagline as italic lead */}
          <p
            className="font-display italic font-light text-fg mb-6"
            style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)", lineHeight: 1.45 }}
          >
            {model.tagline}
          </p>
          <div
            className="w-8 h-px mx-auto mb-6"
            style={{ backgroundColor: "var(--color-accent)", opacity: 0.35 }}
          />
          {bioHtml && (
            <div className="prose-dark text-left">
              <BioRenderer html={bioHtml} />
            </div>
          )}
        </div>
      </section>

      {/* Stats — centered row with ◆ separators */}
      <section
        className="section-pad"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="content-width max-w-2xl mx-auto">
          <OrnamentalDivider />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10 mb-10 text-center">
            {stats.map(({ label, value }) => (
              <div key={label}>
                <p
                  className="font-sans uppercase mb-2"
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.38em",
                    color: "var(--color-accent)",
                  }}
                >
                  {label}
                </p>
                <p
                  className="font-display italic font-light text-fg"
                  style={{ fontSize: "1.2rem" }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>
          <OrnamentalDivider />
        </div>
      </section>

      {/* CTA — centered, ornamental */}
      <section className="section-pad text-center">
        <div className="content-width max-w-lg mx-auto">
          <p
            className="font-sans uppercase mb-4"
            style={{
              fontSize: "9px",
              letterSpacing: "0.55em",
              color: "color-mix(in srgb, var(--color-accent) 55%, transparent)",
            }}
          >
            Get in touch
          </p>
          <h2
            className="font-display italic font-light text-fg mb-4"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
          >
            Would love to hear from you.
          </h2>
          <p className="text-muted font-sans mb-8 leading-relaxed" style={{ fontSize: "0.9375rem" }}>
            Reach out to check availability and discuss what you have in mind.
          </p>
          <div className="flex justify-center">
            <CTAButtons contact={model.contact} />
          </div>
        </div>
      </section>
    </>
  );
}
