/**
 * Noir template — Playfair Display + Inter.
 * Aesthetic: dark glamour, 1940s Hollywood film noir — name bottom-right, framing lines.
 * Interactions: inset border frames on gallery, roman numeral services, deep vignettes.
 */
import Image from "next/image";
import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";

const ROMAN = ["I", "II", "III", "IV", "V"];

export function NoirHome({
  model,
  bioExcerpt,
}: {
  model: ModelConfig;
  bioExcerpt: string;
}) {
  const { testimonials } = model;

  return (
    <>
      {/* ── 1. HERO — name bottom-right, left framing line ───────── */}
      <section className="relative h-screen min-h-175 overflow-hidden">
        <Image
          src={model.hero.src}
          alt={model.hero.alt}
          fill
          priority
          className="object-cover transition-transform duration-3000 hover:scale-[1.03]"
          style={{ objectPosition: "55% 18%" }}
          sizes="100vw"
        />
        {/* Deep dramatic overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(11,11,12,0.62) 0%, rgba(11,11,12,0.32) 45%, rgba(11,11,12,0.88) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(11,11,12,0.5) 0%, transparent 45%, rgba(11,11,12,0.3) 100%)",
          }}
        />

        {/* Left framing line — film-poster edge */}
        <div
          className="absolute left-8 md:left-14 top-[18%] bottom-[18%] hidden md:block"
          style={{
            width: "1px",
            background: "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
            opacity: 0.28,
          }}
        />

        {/* Top-left: city */}
        <p
          className="absolute top-8 left-8 md:left-14 font-sans uppercase"
          style={{ fontSize: "9px", letterSpacing: "0.6em", color: "color-mix(in srgb, var(--color-accent) 40%, transparent)" }}
        >
          {model.city}
        </p>

        {/* Top-right: 18+ */}
        <p
          className="absolute top-8 right-8 font-sans uppercase"
          style={{ fontSize: "9px", letterSpacing: "0.45em", color: "rgba(242,237,230,0.18)" }}
        >
          18+
        </p>

        {/* Name — bottom-right, large italic (unusual placement) */}
        <div className="absolute bottom-20 right-8 md:right-14 text-right">
          <h1
            className="font-display italic font-normal text-fg leading-none"
            style={{ fontSize: "clamp(4.5rem, 11vw, 9rem)" }}
          >
            {model.name}
          </h1>
          <div className="flex items-center justify-end gap-5 mt-4">
            <div
              className="h-px w-10"
              style={{ background: "linear-gradient(to left, transparent, var(--color-accent))", opacity: 0.38 }}
            />
            <p
              className="font-display italic font-normal text-muted/45"
              style={{ fontSize: "clamp(0.85rem, 1.1vw, 0.95rem)" }}
            >
              {model.tagline}
            </p>
          </div>
        </div>

        {/* CTAs — bottom-left */}
        <div className="absolute bottom-12 left-8 md:left-14">
          <CTAButtons contact={model.contact} size="md" />
        </div>
      </section>

      {/* ── 2. ABOUT — photo 55% left, text 45% right ────────────── */}
      <section
        className="grid grid-cols-1 md:grid-cols-[55%_45%] overflow-hidden"
        style={{ minHeight: "min(80vh, 720px)" }}
      >
        {/* Photo */}
        <div className="relative min-h-[50vw] md:min-h-0 overflow-hidden">
          <Image
            src={model.gallery[0]?.src ?? model.hero.src}
            alt={model.name}
            fill
            className="object-cover transition-transform duration-2500 hover:scale-[1.03]"
            style={{ objectPosition: "55% 15%" }}
            sizes="(max-width: 768px) 100vw, 55vw"
          />
          {/* Blend into text panel */}
          <div
            className="absolute inset-0 hidden md:block"
            style={{ background: "linear-gradient(to right, transparent 50%, var(--color-canvas) 100%)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(11,11,12,0.35) 0%, transparent 35%)" }}
          />
        </div>

        {/* Text */}
        <div
          className="flex flex-col justify-center px-8 md:px-10 lg:px-14 py-16 md:py-20"
          style={{ backgroundColor: "var(--color-canvas)" }}
        >
          <FadeIn>
            {/* Large section number watermark */}
            <p
              className="font-display italic font-normal leading-none select-none mb-6"
              style={{
                fontSize: "clamp(4rem, 8vw, 7rem)",
                color: "color-mix(in srgb, var(--color-accent) 8%, transparent)",
                lineHeight: 0.88,
              }}
            >
              01
            </p>

            <p
              className="font-sans uppercase mb-4"
              style={{ fontSize: "9px", letterSpacing: "0.58em", color: "var(--color-accent)" }}
            >
              About
            </p>

            <h2
              className="font-display italic font-normal text-fg leading-tight mb-5"
              style={{ fontSize: "clamp(2rem, 4vw, 3.4rem)" }}
            >
              {model.name}
            </h2>

            <div
              className="w-8 h-px mb-7"
              style={{ backgroundColor: "var(--color-accent)", opacity: 0.42 }}
            />

            {bioExcerpt && (
              <p
                className="font-display italic font-normal text-muted/58 leading-[1.85] mb-8"
                style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)", maxWidth: "33ch" }}
              >
                &ldquo;{bioExcerpt}&rdquo;
              </p>
            )}

            <div className="flex flex-wrap gap-2 mb-8">
              {[...model.languages, `${model.age}`, model.city].map((tag) => (
                <span
                  key={tag}
                  className="font-sans text-muted/38 px-3 py-1 uppercase"
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.2em",
                    border: "1px solid color-mix(in srgb, var(--color-accent) 13%, transparent)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/about"
              className="link-underline font-sans uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.3em", color: "var(--color-accent)" }}
            >
              Read more →
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── 3. SERVICES — roman numerals I, II, III ───────────────── */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="content-width">
          <FadeIn>
            <div
              className="flex items-baseline justify-between pb-4 mb-10"
              style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 11%, transparent)" }}
            >
              <p
                className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.58em", color: "var(--color-accent)" }}
              >
                Services
              </p>
              <Link
                href="/services"
                className="link-underline font-sans uppercase text-muted/40"
                style={{ fontSize: "9px", letterSpacing: "0.38em" }}
              >
                All rates →
              </Link>
            </div>
          </FadeIn>

          {model.services.map((s, i) => (
            <FadeIn key={i} delay={i * 110}>
              <Link
                href="/services"
                className="group relative flex items-start gap-8 md:gap-12 py-8 transition-all"
                style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)" }}
              >
                {/* Roman numeral as large display element */}
                <span
                  className="font-display italic font-normal shrink-0 leading-none select-none"
                  style={{
                    fontSize: "clamp(3rem, 6vw, 5.5rem)",
                    color: "color-mix(in srgb, var(--color-accent) 12%, transparent)",
                    lineHeight: 0.85,
                    minWidth: "4rem",
                    textAlign: "right",
                    transition: "color 0.4s",
                  }}
                >
                  {ROMAN[i] ?? String(i + 1)}
                </span>

                <div className="flex-1 pt-1">
                  <h3
                    className="font-display italic font-normal text-fg group-hover:text-fg/70 transition-colors mb-2"
                    style={{ fontSize: "clamp(1.2rem, 2.2vw, 1.7rem)" }}
                  >
                    {s.title}
                  </h3>
                  {s.description && (
                    <p className="font-sans text-muted/42 text-sm leading-relaxed hidden md:block group-hover:text-muted/62 transition-colors">
                      {s.description}
                    </p>
                  )}
                </div>

                <div className="text-right shrink-0 pt-1">
                  <p
                    className="font-display font-normal"
                    style={{ fontSize: "clamp(1rem, 1.6vw, 1.3rem)", color: "var(--color-accent)" }}
                  >
                    from {formatPrice(s.from, s.currency)}
                  </p>
                  <p className="font-sans text-muted/35 uppercase mt-0.5" style={{ fontSize: "9px", letterSpacing: "0.12em" }}>
                    / {s.unit}
                  </p>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── 4. GALLERY — 3-col with permanent inset accent frames ─── */}
      {model.gallery.length >= 3 && (
        <section className="section-pad pt-0">
          <FadeIn>
            <div className="content-width mb-8 flex items-center justify-between">
              <p
                className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.58em", color: "var(--color-accent)" }}
              >
                Gallery
              </p>
              <Link
                href="/gallery"
                className="link-underline font-sans uppercase text-muted/38"
                style={{ fontSize: "9px", letterSpacing: "0.38em" }}
              >
                View all →
              </Link>
            </div>
          </FadeIn>

          <div className="content-width grid grid-cols-1 md:grid-cols-3 gap-1">
            {model.gallery.slice(0, 3).map((photo, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="relative overflow-hidden group" style={{ aspectRatio: "3/4" }}>
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-2200 group-hover:scale-[1.04]"
                    style={{ objectPosition: "50% 18%" }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Permanent subtle inset frame — film-still feel */}
                  <div
                    className="absolute inset-3 pointer-events-none"
                    style={{ border: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)" }}
                  />
                  {/* Frame brightens on hover */}
                  <div
                    className="absolute inset-3 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ border: "1px solid color-mix(in srgb, var(--color-accent) 48%, transparent)" }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600"
                    style={{ background: "linear-gradient(to top, rgba(11,11,12,0.36) 0%, transparent 50%)" }}
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </section>
      )}

      {/* ── 5. TESTIMONIAL — dramatic large opening quote marks ───── */}
      {testimonials && testimonials.length > 0 && (
        <section className="section-pad" style={{ backgroundColor: "var(--color-canvas)" }}>
          <div className="content-width max-w-2xl mx-auto text-center">
            <FadeIn>
              <p
                className="font-display italic font-normal leading-none select-none mb-4"
                style={{
                  fontSize: "clamp(5rem, 11vw, 9rem)",
                  color: "color-mix(in srgb, var(--color-accent) 14%, transparent)",
                  lineHeight: 0.72,
                }}
                aria-hidden
              >
                &ldquo;
              </p>

              <p
                className="font-display italic font-normal text-fg/85 leading-[1.58] mb-9"
                style={{ fontSize: "clamp(1.3rem, 2.6vw, 2rem)" }}
              >
                {testimonials[0].quote}
              </p>

              <div className="flex items-center justify-center gap-5">
                <div
                  className="h-px w-10"
                  style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 30%, transparent))" }}
                />
                <p className="font-sans uppercase text-muted/42" style={{ fontSize: "9px", letterSpacing: "0.48em" }}>
                  {testimonials[0].firstName} &nbsp;·&nbsp; {testimonials[0].city}
                </p>
                <div
                  className="h-px w-10"
                  style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 30%, transparent))" }}
                />
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 6. CTA — full-bleed photo, left headline + right CTA ──── */}
      <section className="relative section-pad overflow-hidden">
        {model.gallery[4] && (
          <>
            <Image
              src={model.gallery[4].src}
              alt=""
              fill
              className="object-cover"
              style={{ objectPosition: "50% 20%" }}
              sizes="100vw"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(11,11,12,0.97) 0%, rgba(11,11,12,0.92) 45%, rgba(11,11,12,0.78) 100%)",
              }}
            />
          </>
        )}

        <div className="relative content-width">
          <FadeIn>
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
              <div>
                <p
                  className="font-sans uppercase mb-5"
                  style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}
                >
                  By appointment only
                </p>
                <h2
                  className="font-display italic font-normal text-fg leading-tight"
                  style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)" }}
                >
                  Get in touch
                </h2>
              </div>
              <div className="pb-1">
                <CTAButtons contact={model.contact} size="lg" />
              </div>
            </div>

            <div
              className="mt-12 pt-6 flex flex-wrap items-center justify-between gap-4"
              style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
            >
              {[model.city, model.availability, "Response within 24h"].map((v) => (
                <p key={v} className="font-sans uppercase text-muted/25" style={{ fontSize: "9px", letterSpacing: "0.45em" }}>
                  {v}
                </p>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
