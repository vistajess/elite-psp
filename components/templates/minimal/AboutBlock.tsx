import Image from "next/image";
import { CTAButtons } from "@/components/CTAButtons";
import { BioRenderer } from "@/components/BioRenderer";
import { TOP } from "../shared";
import type { AboutBlockProps } from "../types";

export function MinimalAbout({ model, bioHtml }: AboutBlockProps) {
  const stats = [
    { label: "Based in",  value: model.city },
    { label: "Age",       value: String(model.age) },
    { label: "Languages", value: model.languages.join(", ") },
    { label: "Available", value: model.availability },
  ];

  return (
    <>
      {/* Header — accent top border, monumental name */}
      <section style={{ paddingTop: TOP }}>
        <div
          className="content-width pt-8 pb-12"
          style={{
            borderTop: "1px solid color-mix(in srgb, var(--color-accent) 18%, transparent)",
          }}
        >
          <p
            className="font-sans uppercase mb-6"
            style={{
              fontSize: "9px",
              letterSpacing: "0.55em",
              color: "color-mix(in srgb, var(--color-accent) 55%, transparent)",
            }}
          >
            About me
          </p>
          <h1
            className="font-display font-light text-fg leading-none"
            style={{ fontSize: "clamp(4rem, 14vw, 11rem)", letterSpacing: "-0.03em" }}
          >
            {model.name}
          </h1>
        </div>
      </section>

      {/* Tagline + Bio left, Portrait right */}
      <section className="section-pad pt-0">
        <div className="content-width">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-12 md:gap-20 items-start">

            {/* Left: tagline + bio */}
            <div className="flex flex-col gap-8">
              <p
                className="font-display font-light italic text-fg"
                style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", lineHeight: 1.4 }}
              >
                {model.tagline}
              </p>
              {bioHtml && (
                <div className="prose-dark">
                  <BioRenderer html={bioHtml} />
                </div>
              )}
            </div>

            {/* Right: portrait, subordinate to typography */}
            {model.gallery[0] && (
              <div className="relative aspect-[3/4] overflow-hidden md:mt-2">
                <Image
                  src={model.gallery[0].src}
                  alt={model.gallery[0].alt || model.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 35vw"
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats — clean 4-col, generous whitespace */}
      <section
        style={{
          borderTop: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
          borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
        }}
      >
        <div className="content-width">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map(({ label, value }, i) => (
              <div
                key={label}
                className="py-10 px-6"
                style={{
                  borderLeft:
                    i % 2 === 1 || i >= 2
                      ? "1px solid color-mix(in srgb, var(--color-accent) 12%, transparent)"
                      : undefined,
                }}
              >
                <p
                  className="font-sans uppercase mb-2"
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.4em",
                    color: "color-mix(in srgb, var(--color-accent) 50%, transparent)",
                  }}
                >
                  {label}
                </p>
                <p
                  className="font-display font-light text-fg"
                  style={{ fontSize: "clamp(1.2rem, 2vw, 1.5rem)" }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — the typography IS the design */}
      <section className="section-pad">
        <div className="content-width">
          <h2
            className="font-display font-light text-fg mb-10"
            style={{
              fontSize: "clamp(2.5rem, 8vw, 6.5rem)",
              letterSpacing: "-0.025em",
              lineHeight: 1,
            }}
          >
            Get in touch.
          </h2>
          <CTAButtons contact={model.contact} size="lg" />
        </div>
      </section>
    </>
  );
}
