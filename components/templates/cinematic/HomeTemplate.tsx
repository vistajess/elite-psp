/**
 * Cinematic template — Playfair Display (dramatic serif) + Montserrat (clean labels).
 * Aesthetic: film-house, intimate, high-contrast, full-bleed drama.
 * Interactions: ghost-name drift, card border sweep, scroll-reveal.
 */
import Image from "next/image";
import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";

export function CinematicHome({
  model,
  bioExcerpt,
}: {
  model: ModelConfig;
  bioExcerpt: string;
}) {
  const { testimonials } = model;

  return (
    <>
      {/* ── 1. HERO — dark film-opening, name small & centered ── */}
      <section className="relative h-screen min-h-175 flex items-center justify-center overflow-hidden">
        <Image
          src={model.hero.src}
          alt={model.hero.alt}
          fill
          priority
          className="object-cover scale-[1.04] transition-transform duration-4000 hover:scale-100"
          style={{ objectPosition: "50% 15%" }}
          sizes="100vw"
        />

        {/* Film-grade overlay — deep and even */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(11,11,12,0.78) 0%, rgba(11,11,12,0.48) 38%, rgba(11,11,12,0.7) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, transparent 25%, rgba(11,11,12,0.62) 100%)",
          }}
        />

        {/* Thin left vertical line — cinematic framing */}
        <div
          className="absolute left-8 md:left-14 hidden md:block"
          style={{
            top: "20%",
            bottom: "20%",
            width: "1px",
            background: "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
            opacity: 0.28,
          }}
        />
        {/* Thin right vertical line */}
        <div
          className="absolute right-8 md:right-14 hidden md:block"
          style={{
            top: "20%",
            bottom: "20%",
            width: "1px",
            background: "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
            opacity: 0.15,
          }}
        />

        {/* Centered content */}
        <div className="relative text-center px-6 select-none pointer-events-none">
          <p
            className="font-sans uppercase mb-10"
            style={{
              fontSize: "9px",
              letterSpacing: "0.7em",
              color: "rgba(242,237,230,0.22)",
            }}
          >
            {model.city}
          </p>

          {/* Name — Playfair with slow breathing animation */}
          <h1
            className="font-display font-normal text-fg leading-none"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 5.5rem)",
              animation: "name-breathe 8s ease-in-out infinite",
            }}
          >
            {model.name}
          </h1>

          {/* Thin rule + tagline */}
          <div className="flex items-center justify-center gap-5 mt-8">
            <div className="h-px w-10 flex-none" style={{ backgroundColor: "var(--color-accent)", opacity: 0.38 }} />
            <p
              className="font-display italic font-normal"
              style={{
                fontSize: "clamp(0.82rem, 1.1vw, 0.95rem)",
                color: "rgba(242,237,230,0.32)",
                letterSpacing: "0.06em",
              }}
            >
              {model.tagline}
            </p>
            <div className="h-px w-10 flex-none" style={{ backgroundColor: "var(--color-accent)", opacity: 0.38 }} />
          </div>
        </div>

        {/* CTAs — bottom */}
        <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center gap-4">
          <CTAButtons contact={model.contact} size="md" />
          <p
            className="font-sans uppercase"
            style={{ fontSize: "9px", letterSpacing: "0.5em", color: "rgba(154,154,154,0.25)" }}
          >
            18+ &nbsp;·&nbsp; By appointment only
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 right-8 hidden md:flex flex-col items-center gap-3">
          <div
            className="w-px h-12"
            style={{
              animation: "hero-scroll-drop 2.2s ease-in-out infinite",
              background: "linear-gradient(to bottom, var(--color-accent), transparent)",
              opacity: 0.42,
            }}
          />
        </div>
      </section>

      {/* ── 2. ABOUT — full-height photo panel ───────────────── */}
      <section className="relative overflow-hidden" style={{ minHeight: "90vh" }}>
        <Image
          src={model.gallery[0]?.src ?? model.hero.src}
          alt={model.name}
          fill
          className="object-cover transition-transform duration-3000 hover:scale-[1.03]"
          style={{ objectPosition: "60% 18%" }}
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(11,11,12,0.98) 0%, rgba(11,11,12,0.92) 22%, rgba(11,11,12,0.62) 48%, rgba(11,11,12,0.12) 78%, transparent 100%)",
          }}
        />

        <div className="relative content-width flex items-center" style={{ minHeight: "90vh" }}>
          <div className="w-full max-w-md py-24">
            <FadeIn>
              {/* Section number */}
              <p
                className="font-display font-normal leading-none select-none mb-8"
                style={{
                  fontSize: "clamp(5rem, 12vw, 10rem)",
                  color: "color-mix(in srgb, var(--color-accent) 7%, transparent)",
                  lineHeight: 0.88,
                }}
              >
                01
              </p>

              <p
                className="font-sans uppercase mb-5"
                style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}
              >
                About
              </p>

              {/* Name — large Playfair italic */}
              <h2
                className="font-display font-normal italic text-fg leading-[1.05] mb-6"
                style={{ fontSize: "clamp(2.8rem, 5.5vw, 4.5rem)" }}
              >
                {model.name}
              </h2>

              <div
                className="mb-8"
                style={{ width: "40px", height: "1px", backgroundColor: "var(--color-accent)", opacity: 0.48 }}
              />

              {/* Bio — Playfair italic pull-quote treatment */}
              {bioExcerpt && (
                <p
                  className="font-display italic font-normal text-muted/68 leading-[1.8] mb-9"
                  style={{ fontSize: "clamp(1rem, 1.6vw, 1.2rem)", maxWidth: "36ch" }}
                >
                  &ldquo;{bioExcerpt}&rdquo;
                </p>
              )}

              <div className="flex flex-wrap gap-2 mb-9">
                {[model.city, `${model.age}`, ...model.languages].map((tag) => (
                  <span
                    key={tag}
                    className="font-sans text-muted/48 px-3 py-1"
                    style={{
                      fontSize: "10px",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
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
                style={{ fontSize: "10px", letterSpacing: "0.38em", color: "var(--color-accent)" }}
              >
                Read more →
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 3. SERVICES — three tall cards ───────────────────── */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="content-width">
          <FadeIn>
            <div
              className="flex items-center justify-between mb-12 pb-5"
              style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 10%, transparent)" }}
            >
              <p
                className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}
              >
                Services
              </p>
              <Link
                href="/services"
                className="link-underline font-sans uppercase text-muted/42"
                style={{ fontSize: "9px", letterSpacing: "0.4em" }}
              >
                All rates →
              </Link>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 8%, transparent)" }}>
            {model.services.map((s, i) => (
              <FadeIn key={i} delay={i * 130}>
                <Link
                  href="/services"
                  className="group flex flex-col p-8 md:p-10 transition-all duration-500 hover:-translate-y-1"
                  style={{ backgroundColor: "var(--color-surface)" }}
                >
                  {/* Top accent border — sweeps in from left on hover */}
                  <div
                    className="relative mb-8 h-px overflow-hidden"
                    style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 15%, transparent)" }}
                  >
                    <div
                      className="absolute inset-0 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"
                      style={{ backgroundColor: "var(--color-accent)" }}
                    />
                  </div>

                  <span
                    className="font-display font-normal leading-none select-none mb-7"
                    style={{
                      fontSize: "clamp(2.2rem, 3.5vw, 3rem)",
                      color: "color-mix(in srgb, var(--color-accent) 12%, transparent)",
                      transition: "color 0.5s",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3
                    className="font-display font-normal text-fg leading-snug mb-4 flex-1"
                    style={{ fontSize: "clamp(1.1rem, 1.7vw, 1.4rem)" }}
                  >
                    {s.title}
                  </h3>

                  {s.description && (
                    <p
                      className="font-sans text-muted/42 text-xs leading-relaxed mb-6 group-hover:text-muted/62 transition-colors duration-400 hidden md:block"
                      style={{ letterSpacing: "0.02em" }}
                    >
                      {s.description}
                    </p>
                  )}

                  <div className="mt-auto">
                    <p
                      className="font-display font-normal"
                      style={{ fontSize: "clamp(1.05rem, 1.5vw, 1.3rem)", color: "var(--color-accent)" }}
                    >
                      from {formatPrice(s.from, s.currency)}
                    </p>
                    <p
                      className="font-sans text-muted/35 uppercase mt-0.5"
                      style={{ fontSize: "9px", letterSpacing: "0.22em" }}
                    >
                      / {s.unit}
                    </p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. GALLERY — cinematic triptych ──────────────────── */}
      {model.gallery.length >= 3 && (
        <section className="section-pad pt-0">
          <FadeIn>
            <div className="content-width mb-8 flex items-center justify-between">
              <p
                className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}
              >
                Gallery
              </p>
              <Link
                href="/gallery"
                className="link-underline font-sans uppercase text-muted/42"
                style={{ fontSize: "9px", letterSpacing: "0.4em" }}
              >
                View all →
              </Link>
            </div>
          </FadeIn>

          <div
            className="content-width grid gap-1"
            style={{
              gridTemplateColumns: "3fr 2fr",
              gridTemplateRows: "1fr 1fr",
              height: "clamp(480px, 72vw, 920px)",
            }}
          >
            {/* Large portrait — spans both rows via row-span-2 on the FadeIn grid child */}
            <FadeIn className="relative overflow-hidden group row-span-2">
              <Image
                src={model.gallery[1]?.src ?? model.gallery[0].src}
                alt=""
                fill
                className="object-cover transition-transform duration-2200 group-hover:scale-[1.04]"
                style={{ objectPosition: "50% 18%" }}
                sizes="(max-width: 768px) 60vw, 45vw"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background:
                    "linear-gradient(to top, rgba(11,11,12,0.5) 0%, transparent 55%)",
                }}
              />
            </FadeIn>

            {/* Top-right portrait */}
            <FadeIn delay={120} className="relative overflow-hidden group">
              <Image
                src={model.gallery[2]?.src ?? model.gallery[0].src}
                alt=""
                fill
                className="object-cover transition-transform duration-2200 group-hover:scale-[1.05]"
                style={{ objectPosition: "50% 18%" }}
                sizes="(max-width: 768px) 40vw, 30vw"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: "color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
              />
            </FadeIn>

            {/* Bottom-right portrait */}
            <FadeIn delay={200} className="relative overflow-hidden group">
              <Image
                src={model.gallery[3]?.src ?? model.gallery[0].src}
                alt=""
                fill
                className="object-cover transition-transform duration-2200 group-hover:scale-[1.05]"
                style={{ objectPosition: "50% 18%" }}
                sizes="(max-width: 768px) 40vw, 30vw"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: "color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
              />
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 5. TESTIMONIAL — full-bleed photo, quote overlay ─── */}
      {testimonials && testimonials.length > 0 && (
        <section className="relative overflow-hidden section-pad">
          {model.gallery[3] && (
            <>
              <Image
                src={model.gallery[3].src}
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
                    "linear-gradient(to bottom, rgba(11,11,12,0.9) 0%, rgba(11,11,12,0.82) 100%)",
                }}
              />
            </>
          )}

          <div className="relative content-width max-w-2xl mx-auto text-center">
            <FadeIn>
              <div
                className="w-px h-16 mx-auto mb-10"
                style={{
                  background: "linear-gradient(to bottom, transparent, var(--color-accent))",
                  opacity: 0.4,
                }}
              />

              {/* Large Playfair italic quote */}
              <p
                className="font-display italic font-normal text-fg/86 leading-[1.55] mb-9"
                style={{ fontSize: "clamp(1.3rem, 2.8vw, 2.1rem)" }}
              >
                &ldquo;{testimonials[0].quote}&rdquo;
              </p>

              <p
                className="font-sans text-muted/45 uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.5em" }}
              >
                {testimonials[0].firstName} &nbsp;·&nbsp; {testimonials[0].city}
              </p>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 6. CTA — ghost name as drifting background ───────── */}
      <section className="relative section-pad overflow-hidden">
        {/* Ghost name — slow drift */}
        <div
          className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
          aria-hidden
        >
          <span
            className="font-display font-normal italic whitespace-nowrap"
            style={{
              fontSize: "clamp(10rem, 32vw, 28rem)",
              letterSpacing: "0.08em",
              color: "color-mix(in srgb, var(--color-accent) 4%, transparent)",
              lineHeight: 1,
              animation: "ghost-drift 20s ease-in-out infinite",
            }}
          >
            {model.name}
          </span>
        </div>

        <div className="relative content-width max-w-xl mx-auto text-center">
          <FadeIn>
            <p
              className="font-sans uppercase mb-9"
              style={{ fontSize: "9px", letterSpacing: "0.65em", color: "var(--color-accent)" }}
            >
              By appointment only
            </p>

            <h2
              className="font-display font-normal text-fg leading-[1.05] mb-7"
              style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
            >
              Let&apos;s meet
            </h2>

            {/* Thin centered rule */}
            <div
              className="w-px h-12 mx-auto mb-8"
              style={{
                background: "linear-gradient(to bottom, var(--color-accent), transparent)",
                opacity: 0.35,
              }}
            />

            <p
              className="font-display italic font-normal text-muted/55 mb-10 leading-relaxed max-w-xs mx-auto"
              style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)" }}
            >
              Discretion, screening, and genuine company. Reach out to start a conversation.
            </p>

            <div className="flex justify-center mb-10">
              <CTAButtons contact={model.contact} size="lg" />
            </div>

            <p
              className="font-sans text-muted/25 uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.5em" }}
            >
              {model.availability} · {model.city}
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
