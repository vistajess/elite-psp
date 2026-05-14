/**
 * Minimal template — Raleway (geometric display) + DM Sans (clean body).
 * Aesthetic: Swiss luxury brand — pure type, precise grids, zero decoration.
 */
import Image from "next/image";
import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";

export function MinimalHome({
  model,
  bioExcerpt,
}: {
  model: ModelConfig;
  bioExcerpt: string;
}) {
  const { testimonials } = model;

  return (
    <>
      {/* ── 1. HERO — pure typographic: huge name, near-black ── */}
      <section className="relative h-screen min-h-160 flex flex-col items-center justify-center overflow-hidden">
        <Image
          src={model.hero.src}
          alt={model.hero.alt}
          fill
          priority
          className="object-cover"
          style={{ objectPosition: "50% 20%" }}
          sizes="100vw"
        />
        {/* Near-opaque overlay — photo is just texture */}
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(11,11,12,0.9)" }} />

        <div className="relative w-full px-6 text-center">
          <p
            className="font-sans uppercase mb-7"
            style={{
              fontSize: "9px",
              letterSpacing: "0.85em",
              color: "color-mix(in srgb, var(--color-accent) 55%, transparent)",
            }}
          >
            {model.city}
          </p>

          {/* Name — as large as possible */}
          <h1
            className="font-display font-light text-fg leading-none"
            style={{ fontSize: "clamp(5rem, 20vw, 14rem)", letterSpacing: "-0.03em" }}
          >
            {model.name}
          </h1>

          {/* Thin centered rule */}
          <div
            className="w-32 h-px mx-auto my-8"
            style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 28%, transparent)" }}
          />

          <p
            className="font-sans font-light text-muted/38 uppercase"
            style={{ fontSize: "9px", letterSpacing: "0.55em" }}
          >
            {model.tagline}
          </p>
        </div>

        {/* CTAs — pinned bottom */}
        <div className="absolute bottom-12 flex flex-col items-center gap-4">
          <CTAButtons contact={model.contact} size="md" />
          <p
            className="font-sans uppercase"
            style={{ fontSize: "9px", letterSpacing: "0.5em", color: "rgba(154,154,154,0.2)" }}
          >
            18+ · By appointment only
          </p>
        </div>
      </section>

      {/* ── 2. ABOUT — true 50/50 split ─────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        {/* Text panel */}
        <div
          className="flex flex-col justify-center px-8 md:px-12 lg:px-16 py-16 md:py-24 order-2 md:order-1 relative"
          style={{ backgroundColor: "var(--color-surface)" }}
        >
          <div
            className="absolute left-0 top-8 bottom-8 w-px"
            style={{ backgroundColor: "var(--color-accent)", opacity: 0.2 }}
          />

          <FadeIn>
            <p
              className="font-sans uppercase mb-4"
              style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
            >
              About
            </p>

            <h2
              className="font-display font-light text-fg leading-tight mb-5"
              style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", letterSpacing: "-0.02em" }}
            >
              {model.name}
            </h2>

            <div
              className="mb-7"
              style={{ width: "28px", height: "1px", backgroundColor: "var(--color-accent)", opacity: 0.5 }}
            />

            {bioExcerpt && (
              <p
                className="font-sans text-muted/65 leading-[1.95] mb-9"
                style={{ fontSize: "0.9175rem", maxWidth: "36ch" }}
              >
                {bioExcerpt}
              </p>
            )}

            <div className="flex flex-wrap gap-2 mb-10">
              {[`${model.age}`, model.city, ...model.languages].map((tag) => (
                <span
                  key={tag}
                  className="font-sans uppercase text-muted/48 px-3 py-1"
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.18em",
                    border: "1px solid color-mix(in srgb, var(--color-accent) 18%, transparent)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/about"
              className="link-underline font-sans uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.28em", color: "var(--color-accent)" }}
            >
              Full biography →
            </Link>
          </FadeIn>
        </div>

        {/* Photo */}
        <div className="relative min-h-[55vw] md:min-h-140 overflow-hidden order-1 md:order-2">
          <Image
            src={model.gallery[0]?.src ?? model.hero.src}
            alt={model.name}
            fill
            className="object-cover transition-transform duration-2200 hover:scale-[1.04]"
            style={{ objectPosition: "50% 15%" }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* ── 3. SERVICES — rate card: tabular, no decoration ───── */}
      <section className="section-pad">
        <div className="content-width">
          {/* Table header */}
          <FadeIn>
            <div
              className="grid gap-6 items-baseline py-3 font-sans uppercase text-muted/32"
              style={{
                gridTemplateColumns: "2.5rem 1fr auto",
                fontSize: "9px",
                letterSpacing: "0.48em",
                borderTop: "1px solid color-mix(in srgb, var(--color-accent) 18%, transparent)",
                borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 10%, transparent)",
              }}
            >
              <span>#</span>
              <span>Service</span>
              <span>Rate</span>
            </div>
          </FadeIn>

          {model.services.map((s, i) => (
            <FadeIn key={i} delay={i * 80}>
              <Link
                href="/services"
                className="group grid gap-6 items-center py-8 transition-colors"
                style={{
                  gridTemplateColumns: "2.5rem 1fr auto",
                  borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)",
                }}
              >
                <span
                  className="font-sans tabular-nums"
                  style={{
                    fontSize: "10px",
                    color: "color-mix(in srgb, var(--color-accent) 35%, transparent)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div>
                  <p
                    className="font-display font-light text-fg/88 group-hover:text-fg transition-colors"
                    style={{ fontSize: "clamp(1rem, 1.8vw, 1.45rem)", letterSpacing: "-0.01em" }}
                  >
                    {s.title}
                  </p>
                  {s.description && (
                    <p
                      className="font-sans text-muted/38 text-xs mt-1 hidden md:block leading-relaxed"
                      style={{ maxWidth: "50ch" }}
                    >
                      {s.description}
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <p
                    className="font-display font-light"
                    style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.2rem)", color: "var(--color-accent)" }}
                  >
                    {formatPrice(s.from, s.currency)}
                  </p>
                  <p className="font-sans text-muted/32 uppercase mt-0.5" style={{ fontSize: "9px", letterSpacing: "0.1em" }}>
                    / {s.unit}
                  </p>
                </div>
              </Link>
            </FadeIn>
          ))}

          <FadeIn delay={model.services.length * 80 + 60}>
            <div className="mt-8 flex justify-end">
              <Link
                href="/services"
                className="link-underline font-sans uppercase text-muted/38"
                style={{ fontSize: "9px", letterSpacing: "0.3em" }}
              >
                Full rate card →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 4. GALLERY — two tall equal portraits ─────────────── */}
      {model.gallery.length >= 2 && (
        <section className="section-pad pt-0">
          <FadeIn>
            <div className="content-width mb-7 flex items-center justify-between">
              <p
                className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
              >
                Gallery
              </p>
              <Link
                href="/gallery"
                className="link-underline font-sans uppercase text-muted/38"
                style={{ fontSize: "9px", letterSpacing: "0.28em" }}
              >
                View all →
              </Link>
            </div>
          </FadeIn>

          <div className="content-width grid grid-cols-2 gap-1">
            {model.gallery.slice(0, 2).map((photo, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div
                  className="relative overflow-hidden group"
                  style={{ aspectRatio: "2/3" }}
                >
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-2200 group-hover:scale-[1.05]"
                    style={{ objectPosition: "50% 15%" }}
                    sizes="(max-width: 768px) 50vw, 50vw"
                  />
                  {/* Minimal: just a very subtle darken, no frame */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ backgroundColor: "rgba(11,11,12,0.1)" }}
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </section>
      )}

      {/* ── 5. TESTIMONIAL — stripped, canvas background ─────── */}
      {testimonials && testimonials.length > 0 && (
        <section className="section-pad">
          <div className="content-width max-w-2xl">
            <FadeIn>
              <div
                className="w-5 h-px mb-10"
                style={{ backgroundColor: "var(--color-accent)", opacity: 0.55 }}
              />

              <p
                className="font-display font-light italic text-fg/72 leading-[1.75] mb-7"
                style={{ fontSize: "clamp(1.15rem, 2.2vw, 1.6rem)" }}
              >
                &ldquo;{testimonials[0].quote}&rdquo;
              </p>

              <p
                className="font-sans uppercase text-muted/38"
                style={{ fontSize: "9px", letterSpacing: "0.42em" }}
              >
                — {testimonials[0].firstName}, {testimonials[0].city}
              </p>

              {testimonials[1] && (
                <div
                  className="mt-12 pt-10"
                  style={{
                    borderTop: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)",
                  }}
                >
                  <p
                    className="font-display font-light italic text-muted/45 leading-relaxed mb-5"
                    style={{ fontSize: "clamp(0.9rem, 1.5vw, 1.1rem)" }}
                  >
                    &ldquo;{testimonials[1].quote}&rdquo;
                  </p>
                  <p
                    className="font-sans uppercase text-muted/28"
                    style={{ fontSize: "9px", letterSpacing: "0.38em" }}
                  >
                    — {testimonials[1].firstName}, {testimonials[1].city}
                  </p>
                </div>
              )}
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 6. CTA — clean two-column, architectural ─────────── */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="content-width grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <FadeIn>
            <p
              className="font-sans uppercase mb-7"
              style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
            >
              Get in touch
            </p>

            <h2
              className="font-display font-light text-fg leading-tight mb-6"
              style={{ fontSize: "clamp(2.6rem, 5.5vw, 4.8rem)", letterSpacing: "-0.02em" }}
            >
              Book a meeting
            </h2>

            <div
              className="w-7 h-px mb-7"
              style={{ backgroundColor: "var(--color-accent)", opacity: 0.42 }}
            />

            <p
              className="font-sans text-muted/55 mb-10 leading-[1.9]"
              style={{ fontSize: "0.9175rem", maxWidth: "30ch" }}
            >
              Genuine inquiries only. ID verification required before confirmation.
            </p>

            <CTAButtons contact={model.contact} size="lg" />
          </FadeIn>

          {/* Info panel */}
          <FadeIn delay={160}>
            <div
              className="space-y-7 pl-0 md:pl-8"
              style={{
                borderLeft: "1px solid color-mix(in srgb, var(--color-accent) 9%, transparent)",
              }}
            >
              {[
                { label: "Location", value: model.city },
                { label: "Availability", value: model.availability },
                { label: "Response time", value: "Within 24 hours" },
                { label: "Screening", value: "ID verification required" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p
                    className="font-sans uppercase mb-1"
                    style={{
                      fontSize: "9px",
                      letterSpacing: "0.42em",
                      color: "color-mix(in srgb, var(--color-accent) 48%, transparent)",
                    }}
                  >
                    {label}
                  </p>
                  <p className="font-sans text-muted/60" style={{ fontSize: "0.9175rem" }}>
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
