/**
 * Couture template — Raleway + Inter.
 * Aesthetic: high fashion, bold, graphic — Saint Laurent / Balenciaga brand site.
 * Interactions: oversized typography, edge-to-edge service bands, horizontal filmstrip.
 */
import Image from "next/image";
import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";

export function CoutureHome({
  model,
  bioExcerpt,
}: {
  model: ModelConfig;
  bioExcerpt: string;
}) {
  const { testimonials } = model;

  return (
    <>
      {/* ── 1. HERO — giant name at bottom-left, photo breathes ── */}
      <section className="relative h-screen min-h-170 overflow-hidden">
        <Image
          src={model.hero.src}
          alt={model.hero.alt}
          fill
          priority
          className="object-cover transition-transform duration-3500 hover:scale-[1.03]"
          style={{ objectPosition: "60% 15%" }}
          sizes="100vw"
        />
        {/* Top and bottom fades, center left clear */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(11,11,12,0.52) 0%, rgba(11,11,12,0) 28%, rgba(11,11,12,0) 55%, rgba(11,11,12,0.9) 100%)",
          }}
        />

        {/* Top bar: city + 18+ */}
        <div
          className="absolute top-10 left-0 right-0 flex items-center justify-between"
          style={{
            paddingLeft: "max(1.5rem, calc(50vw - 600px))",
            paddingRight: "max(1.5rem, calc(50vw - 600px))",
          }}
        >
          <p
            className="font-sans uppercase text-muted/30"
            style={{ fontSize: "9px", letterSpacing: "0.6em" }}
          >
            {model.city}
          </p>
          <p
            className="font-sans uppercase"
            style={{ fontSize: "9px", letterSpacing: "0.45em", color: "rgba(242,237,230,0.18)" }}
          >
            18+
          </p>
        </div>

        {/* HUGE name — bottom-left, bleeds right for long names */}
        <div
          className="absolute bottom-16 left-0 overflow-hidden"
          style={{ paddingLeft: "max(1.5rem, calc(50vw - 600px))" }}
        >
          <h1
            className="font-display font-light text-fg whitespace-nowrap"
            style={{ fontSize: "clamp(7rem, 28vw, 22rem)", letterSpacing: "-0.04em", lineHeight: 0.86 }}
          >
            {model.name}
          </h1>
        </div>

        {/* CTAs — bottom-right */}
        <div
          className="absolute bottom-12 right-0"
          style={{ paddingRight: "max(1.5rem, calc(50vw - 600px))" }}
        >
          <CTAButtons contact={model.contact} size="sm" />
        </div>
      </section>

      {/* ── 2. INFO STRIP — edge-to-edge fact bar ─────────────── */}
      <div
        style={{
          borderTop: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
          borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
          backgroundColor: "var(--color-surface)",
          paddingLeft: "max(1.5rem, calc(50vw - 600px))",
          paddingRight: "max(1.5rem, calc(50vw - 600px))",
        }}
      >
        <div className="flex flex-wrap gap-8 py-5">
          {[
            { label: "Location", value: model.city },
            { label: "Age", value: String(model.age) },
            { label: "Availability", value: model.availability },
            { label: "Response", value: "Within 24h" },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-baseline gap-3">
              <span
                className="font-sans uppercase text-muted/30"
                style={{ fontSize: "9px", letterSpacing: "0.45em" }}
              >
                {label}
              </span>
              <span
                className="font-sans font-light text-fg/58"
                style={{ fontSize: "0.875rem", letterSpacing: "0.02em" }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── 3. ABOUT — 50/50 with giant name watermark ─────────── */}
      <section
        className="relative grid grid-cols-1 md:grid-cols-2 overflow-hidden"
        style={{ minHeight: "min(80vh, 760px)" }}
      >
        {/* Text side */}
        <div
          className="relative flex flex-col justify-center overflow-hidden order-2 md:order-1"
          style={{
            backgroundColor: "var(--color-canvas)",
            padding: "clamp(2.5rem, 5vw, 5rem) max(1.5rem, 5vw)",
          }}
        >
          {/* Giant faint name watermark */}
          <span
            className="absolute inset-0 flex items-center font-display font-light text-fg/3 whitespace-nowrap overflow-hidden select-none pointer-events-none"
            style={{ fontSize: "clamp(6rem, 13vw, 11rem)", letterSpacing: "-0.04em", lineHeight: 1 }}
            aria-hidden
          >
            {model.name}
          </span>

          <FadeIn>
            <p
              className="font-sans uppercase mb-4 relative z-10"
              style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}
            >
              About
            </p>

            <h2
              className="font-display font-light text-fg leading-tight mb-7 relative z-10"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", letterSpacing: "-0.03em" }}
            >
              {model.name}
            </h2>

            <div
              className="w-8 h-px mb-7 relative z-10"
              style={{ backgroundColor: "var(--color-accent)", opacity: 0.4 }}
            />

            {bioExcerpt && (
              <p
                className="font-sans text-muted/58 leading-[1.9] mb-8 relative z-10"
                style={{ fontSize: "0.9375rem", maxWidth: "34ch" }}
              >
                {bioExcerpt}
              </p>
            )}

            <div className="flex flex-wrap gap-2 mb-8 relative z-10">
              {[...model.languages, `${model.age}`, model.city].map((tag) => (
                <span
                  key={tag}
                  className="font-sans uppercase text-muted/42 px-3 py-1"
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.16em",
                    border: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/about"
              className="link-underline font-sans uppercase relative z-10"
              style={{ fontSize: "9px", letterSpacing: "0.3em", color: "var(--color-accent)" }}
            >
              About me →
            </Link>
          </FadeIn>
        </div>

        {/* Photo */}
        <div className="relative min-h-[55vw] md:min-h-0 overflow-hidden order-1 md:order-2">
          <Image
            src={model.gallery[0]?.src ?? model.hero.src}
            alt={model.name}
            fill
            className="object-cover transition-transform duration-2500 hover:scale-[1.04]"
            style={{ objectPosition: "55% 15%" }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* ── 4. SERVICES — full-width edge-to-edge horizontal bands ─ */}
      <section>
        <FadeIn>
          <div
            className="flex items-baseline justify-between py-5"
            style={{
              paddingLeft: "max(1.5rem, calc(50vw - 600px))",
              paddingRight: "max(1.5rem, calc(50vw - 600px))",
              borderTop: "1px solid color-mix(in srgb, var(--color-accent) 14%, transparent)",
              borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)",
            }}
          >
            <p
              className="font-sans uppercase text-muted/32"
              style={{ fontSize: "9px", letterSpacing: "0.55em" }}
            >
              Services
            </p>
            <Link
              href="/services"
              className="link-underline font-sans uppercase text-muted/35"
              style={{ fontSize: "9px", letterSpacing: "0.35em" }}
            >
              All rates →
            </Link>
          </div>
        </FadeIn>

        {model.services.map((s, i) => (
          <FadeIn key={i} delay={i * 110}>
            <Link
              href="/services"
              className="group flex items-center transition-colors duration-300"
              style={{
                paddingLeft: "max(1.5rem, calc(50vw - 600px))",
                paddingRight: "max(1.5rem, calc(50vw - 600px))",
                paddingTop: "clamp(1.5rem, 3vw, 3rem)",
                paddingBottom: "clamp(1.5rem, 3vw, 3rem)",
                backgroundColor: i % 2 === 0 ? "var(--color-canvas)" : "var(--color-surface)",
                borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)",
              }}
            >
              {/* Large faint number */}
              <span
                className="font-display font-light leading-none select-none shrink-0"
                style={{
                  fontSize: "clamp(2.5rem, 5.5vw, 5rem)",
                  color: "color-mix(in srgb, var(--color-accent) 10%, transparent)",
                  letterSpacing: "-0.04em",
                  lineHeight: 0.88,
                  width: "clamp(3.5rem, 7vw, 6.5rem)",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Title */}
              <span
                className="font-display font-light text-fg group-hover:text-fg/65 transition-colors flex-1 text-center"
                style={{ fontSize: "clamp(1.3rem, 3vw, 2.6rem)", letterSpacing: "-0.02em" }}
              >
                {s.title}
              </span>

              {/* Price */}
              <div className="text-right shrink-0" style={{ width: "clamp(5rem, 10vw, 9rem)" }}>
                <p
                  className="font-display font-light"
                  style={{ fontSize: "clamp(1rem, 1.7vw, 1.5rem)", color: "var(--color-accent)" }}
                >
                  {formatPrice(s.from, s.currency)}
                </p>
                <p className="font-sans text-muted/32 uppercase mt-0.5" style={{ fontSize: "9px", letterSpacing: "0.12em" }}>
                  / {s.unit}
                </p>
              </div>
            </Link>
          </FadeIn>
        ))}
      </section>

      {/* ── 5. GALLERY — horizontal scroll filmstrip ──────────── */}
      {model.gallery.length >= 3 && (
        <section className="section-pad">
          <FadeIn>
            <div
              className="flex items-center justify-between mb-8"
              style={{
                paddingLeft: "max(1.5rem, calc(50vw - 600px))",
                paddingRight: "max(1.5rem, calc(50vw - 600px))",
              }}
            >
              <p
                className="font-sans uppercase text-muted/32"
                style={{ fontSize: "9px", letterSpacing: "0.55em" }}
              >
                Gallery
              </p>
              <Link
                href="/gallery"
                className="link-underline font-sans uppercase text-muted/35"
                style={{ fontSize: "9px", letterSpacing: "0.35em" }}
              >
                View all →
              </Link>
            </div>
          </FadeIn>

          <div
            className="flex gap-1 overflow-x-auto scrollbar-none"
            style={{
              paddingLeft: "max(1.5rem, calc(50vw - 600px))",
              paddingRight: "max(1.5rem, calc(50vw - 600px))",
            }}
          >
            {model.gallery.slice(0, 7).map((photo, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div
                  className="relative shrink-0 overflow-hidden group"
                  style={{ width: "clamp(180px, 28vw, 360px)", height: "clamp(270px, 42vw, 540px)" }}
                >
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-1900 group-hover:scale-[1.05]"
                    style={{ objectPosition: "50% 18%" }}
                    sizes="30vw"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </section>
      )}

      {/* ── 6. TESTIMONIAL ────────────────────────────────────── */}
      {testimonials && testimonials.length > 0 && (
        <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
          <div
            className="max-w-2xl"
            style={{ paddingLeft: "max(1.5rem, calc(50vw - 600px))" }}
          >
            <FadeIn>
              <div
                className="w-8 h-px mb-10"
                style={{ backgroundColor: "var(--color-accent)", opacity: 0.5 }}
              />
              <p
                className="font-display font-light italic text-fg/75 leading-[1.72] mb-7"
                style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.7rem)" }}
              >
                &ldquo;{testimonials[0].quote}&rdquo;
              </p>
              <p className="font-sans uppercase text-muted/38" style={{ fontSize: "9px", letterSpacing: "0.42em" }}>
                — {testimonials[0].firstName}, {testimonials[0].city}
              </p>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 7. CTA — left headline, right CTA in one row ──────── */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-canvas)" }}>
        <div
          style={{
            paddingLeft: "max(1.5rem, calc(50vw - 600px))",
            paddingRight: "max(1.5rem, calc(50vw - 600px))",
          }}
        >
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
                  className="font-display font-light text-fg leading-none"
                  style={{ fontSize: "clamp(4rem, 9vw, 8rem)", letterSpacing: "-0.03em" }}
                >
                  Book now
                </h2>
              </div>
              <div className="pb-1">
                <CTAButtons contact={model.contact} size="lg" />
              </div>
            </div>

            <div
              className="mt-14 pt-6 flex flex-wrap items-center justify-between gap-4"
              style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 10%, transparent)" }}
            >
              {[model.city, model.availability, "ID verified"].map((v) => (
                <p
                  key={v}
                  className="font-sans uppercase text-muted/25"
                  style={{ fontSize: "9px", letterSpacing: "0.48em" }}
                >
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
