import Image from "next/image";
import { CTAButtons } from "@/components/CTAButtons";
import { BioRenderer } from "@/components/BioRenderer";
import { TOP } from "../shared";
import type { AboutBlockProps } from "../types";

export function EditorialAbout({ model, bioHtml }: AboutBlockProps) {
  const stats = [
    { label: "Based in",  value: model.city },
    { label: "Age",       value: String(model.age) },
    { label: "Languages", value: model.languages.join(", ") },
    { label: "Available", value: model.availability },
  ];

  return (
    <>
      {/* Header — surface bg, ghost numeral */}
      <section
        className="section-pad pb-10"
        style={{ backgroundColor: "var(--color-surface)", paddingTop: TOP }}
      >
        <div className="content-width relative">
          <p
            className="absolute right-0 top-0 font-display font-light leading-none select-none pointer-events-none hidden md:block"
            style={{
              fontSize: "clamp(5rem, 10vw, 9rem)",
              color: "color-mix(in srgb, var(--color-accent) 5%, transparent)",
              lineHeight: 0.88,
            }}
          >
            02
          </p>
          <p
            className="font-sans uppercase mb-4"
            style={{ fontSize: "9px", letterSpacing: "0.32em", color: "var(--color-accent)" }}
          >
            About me
          </p>
          <h1
            className="font-display font-light text-fg leading-tight"
            style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}
          >
            {model.name}
          </h1>
          <div className="w-10 h-px mt-6" style={{ backgroundColor: "var(--color-accent)", opacity: 0.38 }} />
        </div>
      </section>

      {/* Photo + Bio */}
      <section className="section-pad">
        <div className="content-width">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">

            {/* Portrait with editorial corner frame */}
            {model.gallery[0] && (
              <div className="relative">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={model.gallery[0].src}
                    alt={model.gallery[0].alt || model.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                </div>
                {/* Offset corner accent */}
                <div
                  className="absolute -bottom-3 -right-3 w-20 h-20 pointer-events-none"
                  style={{ border: "1px solid color-mix(in srgb, var(--color-accent) 20%, transparent)" }}
                />
                {/* Ghost photo number */}
                <p
                  className="absolute top-3 left-4 font-display font-light leading-none select-none pointer-events-none"
                  style={{
                    fontSize: "clamp(2rem, 4vw, 3.5rem)",
                    color: "color-mix(in srgb, var(--color-fg) 8%, transparent)",
                  }}
                >
                  01
                </p>
              </div>
            )}

            {/* Bio with pull-quote */}
            <div className="flex flex-col justify-center gap-8">
              <blockquote
                className="font-display italic font-light text-fg"
                style={{
                  fontSize: "clamp(1.35rem, 2.6vw, 1.9rem)",
                  lineHeight: 1.35,
                  borderLeft: "2px solid var(--color-accent)",
                  paddingLeft: "1.5rem",
                }}
              >
                {model.tagline}
              </blockquote>
              {bioHtml && (
                <div className="prose-dark">
                  <BioRenderer html={bioHtml} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats — gap-px grid creates hairline dividers via canvas bg */}
      <section
        className="border-t"
        style={{ borderColor: "color-mix(in srgb, var(--color-accent) 10%, transparent)" }}
      >
        <div className="content-width">
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-px"
            style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 10%, transparent)" }}
          >
            {stats.map(({ label, value }) => (
              <div
                key={label}
                className="px-6 py-10"
                style={{ backgroundColor: "var(--color-canvas)" }}
              >
                <p
                  className="font-sans uppercase mb-3"
                  style={{ fontSize: "9px", letterSpacing: "0.28em", color: "var(--color-accent)" }}
                >
                  {label}
                </p>
                <p
                  className="font-display font-light text-fg"
                  style={{ fontSize: "clamp(1.2rem, 2.2vw, 1.6rem)" }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="content-width max-w-2xl">
          <p
            className="font-sans uppercase mb-4"
            style={{ fontSize: "9px", letterSpacing: "0.32em", color: "var(--color-accent)" }}
          >
            Get in touch
          </p>
          <h2
            className="font-display font-light text-fg mb-6"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Let&apos;s make something beautiful.
          </h2>
          <p
            className="text-muted font-sans leading-relaxed mb-8"
            style={{ fontSize: "0.9375rem", maxWidth: "36rem" }}
          >
            Reach out to check availability. I respond to genuine inquiries within 24 hours.
          </p>
          <CTAButtons contact={model.contact} />
        </div>
      </section>
    </>
  );
}
