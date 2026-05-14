/**
 * Boudoir template — Cormorant Garamond + DM Sans.
 * Aesthetic: intimate, warm, personal — a private portfolio, not a magazine.
 * Interactions: soft overlays, gentle scale, warm ornamental dividers.
 */
import Image from "next/image";
import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";

export function BoudoirHome({
  model,
  bioExcerpt,
}: {
  model: ModelConfig;
  bioExcerpt: string;
}) {
  const { testimonials } = model;

  return (
    <>
      {/* ── 1. HERO — warm candlelight glow, centered italic name ── */}
      <section className="relative h-screen min-h-175 flex flex-col items-center justify-center overflow-hidden">
        <Image
          src={model.hero.src}
          alt={model.hero.alt}
          fill
          priority
          className="object-cover scale-[1.02] transition-transform duration-4000 hover:scale-100"
          style={{ objectPosition: "50% 18%" }}
          sizes="100vw"
        />
        {/* Warm radial glow — light center, dark edges (candlelight) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 85% 90% at 50% 42%, rgba(11,11,12,0.1) 0%, rgba(11,11,12,0.7) 62%, rgba(11,11,12,0.97) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(11,11,12,1) 0%, transparent 32%)" }}
        />

        <div className="relative text-center px-6 select-none pointer-events-none">
          {/* Ornamental rule + city */}
          <div className="flex items-center justify-center gap-5 mb-8">
            <div
              className="h-px w-14 flex-none"
              style={{ background: "linear-gradient(to right, transparent, var(--color-accent))", opacity: 0.42 }}
            />
            <p
              className="font-sans uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.72em", color: "color-mix(in srgb, var(--color-accent) 58%, transparent)" }}
            >
              {model.city}
            </p>
            <div
              className="h-px w-14 flex-none"
              style={{ background: "linear-gradient(to left, transparent, var(--color-accent))", opacity: 0.42 }}
            />
          </div>

          <h1
            className="font-display italic font-light text-fg leading-none mb-7"
            style={{ fontSize: "clamp(4.5rem, 12vw, 10rem)" }}
          >
            {model.name}
          </h1>

          <p
            className="font-display italic font-light text-muted/50"
            style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.15rem)" }}
          >
            {model.tagline}
          </p>
        </div>

        <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center gap-4">
          <CTAButtons contact={model.contact} size="md" />
          <p
            className="font-sans uppercase"
            style={{ fontSize: "9px", letterSpacing: "0.5em", color: "rgba(154,154,154,0.22)" }}
          >
            18+ · By appointment only
          </p>
        </div>
      </section>

      {/* ── 2. BIO QUOTE — centered, ornamental dividers ─────────── */}
      {bioExcerpt && (
        <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
          <div className="content-width max-w-3xl mx-auto text-center">
            <FadeIn>
              <div className="flex items-center justify-center gap-6 mb-9">
                <div
                  className="h-px flex-1"
                  style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 22%, transparent))" }}
                />
                <span className="font-sans" style={{ color: "color-mix(in srgb, var(--color-accent) 32%, transparent)", fontSize: "8px" }}>◆</span>
                <div
                  className="h-px flex-1"
                  style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 22%, transparent))" }}
                />
              </div>

              <p
                className="font-display italic font-light text-fg/82 leading-[1.72]"
                style={{ fontSize: "clamp(1.35rem, 2.8vw, 2.1rem)" }}
              >
                &ldquo;{bioExcerpt}&rdquo;
              </p>

              <div className="flex items-center justify-center gap-6 mt-9">
                <div
                  className="h-px flex-1"
                  style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 22%, transparent))" }}
                />
                <Link
                  href="/about"
                  className="link-underline font-sans uppercase"
                  style={{ fontSize: "9px", letterSpacing: "0.38em", color: "var(--color-accent)" }}
                >
                  Read more
                </Link>
                <div
                  className="h-px flex-1"
                  style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 22%, transparent))" }}
                />
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 3. ABOUT — photo left, warm blend, text right ────────── */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        {/* Photo */}
        <div className="relative min-h-[55vw] md:min-h-140 overflow-hidden">
          <Image
            src={model.gallery[0]?.src ?? model.hero.src}
            alt={model.name}
            fill
            className="object-cover transition-transform duration-2200 hover:scale-[1.04]"
            style={{ objectPosition: "55% 15%" }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Warm blend toward the text panel */}
          <div
            className="absolute inset-0 hidden md:block"
            style={{ background: "linear-gradient(to right, transparent 55%, var(--color-surface) 100%)" }}
          />
        </div>

        {/* Text */}
        <div
          className="flex flex-col justify-center px-8 md:px-12 lg:px-16 py-16 md:py-24"
          style={{ backgroundColor: "var(--color-surface)" }}
        >
          <FadeIn>
            <p
              className="font-sans uppercase mb-4"
              style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
            >
              About me
            </p>

            <h2
              className="font-display italic font-light text-fg leading-tight mb-5"
              style={{ fontSize: "clamp(2.2rem, 4.2vw, 3.5rem)" }}
            >
              {model.name}
            </h2>

            <div
              className="mb-7"
              style={{ width: "30px", height: "1px", backgroundColor: "var(--color-accent)", opacity: 0.48 }}
            />

            <div className="flex flex-wrap gap-2 mb-8">
              {[`${model.age}`, model.city, ...model.languages].map((tag) => (
                <span
                  key={tag}
                  className="font-sans uppercase text-muted/45 px-3 py-1"
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.18em",
                    border: "1px solid color-mix(in srgb, var(--color-accent) 15%, transparent)",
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
              Full biography →
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── 4. SERVICES — 2-col warm cards with growing accent line ─ */}
      <section className="section-pad">
        <div className="content-width">
          <FadeIn>
            <div className="text-center mb-12">
              <p
                className="font-sans uppercase mb-3"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
              >
                Services
              </p>
              <p
                className="font-display italic font-light text-muted/50"
                style={{ fontSize: "clamp(0.9rem, 1.3vw, 1rem)" }}
              >
                Thoughtfully offered, clearly defined.
              </p>
            </div>
          </FadeIn>

          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-px"
            style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 7%, transparent)" }}
          >
            {model.services.map((s, i) => (
              <FadeIn key={i} delay={i * 100}>
                <Link
                  href="/services"
                  className="group flex flex-col p-8 md:p-10 transition-colors duration-300"
                  style={{ backgroundColor: "var(--color-surface)" }}
                >
                  {/* Warm accent line that grows on hover */}
                  <div
                    className="h-px mb-8 transition-all duration-500 group-hover:w-16"
                    style={{ width: "28px", backgroundColor: "var(--color-accent)", opacity: 0.52 }}
                  />

                  <h3
                    className="font-display italic font-light text-fg leading-snug mb-3"
                    style={{ fontSize: "clamp(1.2rem, 1.9vw, 1.55rem)" }}
                  >
                    {s.title}
                  </h3>

                  {s.description && (
                    <p className="font-sans text-muted/45 text-sm leading-relaxed mb-6 flex-1 group-hover:text-muted/65 transition-colors">
                      {s.description}
                    </p>
                  )}

                  <div className="mt-auto">
                    <p
                      className="font-display font-light"
                      style={{ fontSize: "clamp(1rem, 1.5vw, 1.25rem)", color: "var(--color-accent)" }}
                    >
                      from {formatPrice(s.from, s.currency)}
                    </p>
                    <p className="font-sans text-muted/32 uppercase mt-0.5" style={{ fontSize: "9px", letterSpacing: "0.12em" }}>
                      / {s.unit}
                    </p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={model.services.length * 100 + 80}>
            <div className="mt-8 text-center">
              <Link
                href="/services"
                className="link-underline font-sans uppercase text-muted/38"
                style={{ fontSize: "9px", letterSpacing: "0.32em" }}
              >
                View all rates →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 5. GALLERY — 3-col portrait grid ─────────────────────── */}
      {model.gallery.length >= 3 && (
        <section className="section-pad pt-0">
          <FadeIn>
            <div className="content-width mb-8 flex items-center justify-between">
              <p
                className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
              >
                Gallery
              </p>
              <Link
                href="/gallery"
                className="link-underline font-sans uppercase text-muted/38"
                style={{ fontSize: "9px", letterSpacing: "0.3em" }}
              >
                View all →
              </Link>
            </div>
          </FadeIn>

          <div className="content-width grid grid-cols-1 sm:grid-cols-3 gap-1">
            {model.gallery.slice(0, 3).map((photo, i) => (
              <FadeIn key={i} delay={i * 70}>
                <div className="relative overflow-hidden group" style={{ aspectRatio: "2/3" }}>
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-1900 group-hover:scale-[1.05]"
                    style={{ objectPosition: "50% 18%" }}
                    sizes="(max-width: 768px) 33vw, 33vw"
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600"
                    style={{ backgroundColor: "rgba(11,11,12,0.15)" }}
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </section>
      )}

      {/* ── 6. TESTIMONIAL — diamond ornament, warm surface ──────── */}
      {testimonials && testimonials.length > 0 && (
        <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
          <div className="content-width max-w-2xl mx-auto text-center">
            <FadeIn>
              <div className="flex items-center justify-center gap-5 mb-9">
                <div
                  className="h-px w-12"
                  style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 26%, transparent))" }}
                />
                <span className="font-sans" style={{ color: "color-mix(in srgb, var(--color-accent) 32%, transparent)", fontSize: "8px" }}>◆</span>
                <div
                  className="h-px w-12"
                  style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 26%, transparent))" }}
                />
              </div>

              <p
                className="font-display italic font-light text-fg/78 leading-[1.78] mb-8"
                style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.7rem)" }}
              >
                &ldquo;{testimonials[0].quote}&rdquo;
              </p>

              <p className="font-sans uppercase text-muted/38" style={{ fontSize: "9px", letterSpacing: "0.42em" }}>
                {testimonials[0].firstName} &nbsp;·&nbsp; {testimonials[0].city}
              </p>

              {testimonials[1] && (
                <div
                  className="mt-12 pt-10"
                  style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
                >
                  <p
                    className="font-display italic font-light text-muted/48 leading-relaxed mb-5"
                    style={{ fontSize: "clamp(0.9rem, 1.6vw, 1.15rem)" }}
                  >
                    &ldquo;{testimonials[1].quote}&rdquo;
                  </p>
                  <p className="font-sans uppercase text-muted/28" style={{ fontSize: "9px", letterSpacing: "0.38em" }}>
                    {testimonials[1].firstName} · {testimonials[1].city}
                  </p>
                </div>
              )}
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 7. CTA — soft name watermark, intimate centered ──────── */}
      <section className="relative section-pad overflow-hidden">
        <div
          className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
          aria-hidden
        >
          <span
            className="font-display italic font-light whitespace-nowrap"
            style={{
              fontSize: "clamp(8rem, 26vw, 20rem)",
              color: "color-mix(in srgb, var(--color-accent) 3.5%, transparent)",
              letterSpacing: "0.06em",
            }}
          >
            {model.name}
          </span>
        </div>

        <div className="relative content-width max-w-lg mx-auto text-center">
          <FadeIn>
            <p
              className="font-sans uppercase mb-7"
              style={{ fontSize: "9px", letterSpacing: "0.58em", color: "var(--color-accent)" }}
            >
              By appointment only
            </p>

            <h2
              className="font-display italic font-light text-fg leading-tight mb-7"
              style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}
            >
              Let&apos;s meet
            </h2>

            <div className="flex items-center justify-center gap-6 mb-9">
              <div
                className="h-px flex-1 max-w-20"
                style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 28%, transparent))" }}
              />
              <p
                className="font-display italic font-light text-muted/48"
                style={{ fontSize: "clamp(0.9rem, 1.3vw, 1rem)" }}
              >
                Reach out directly.
              </p>
              <div
                className="h-px flex-1 max-w-20"
                style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 28%, transparent))" }}
              />
            </div>

            <div className="flex justify-center mb-9">
              <CTAButtons contact={model.contact} size="lg" />
            </div>

            <p className="font-sans uppercase text-muted/22" style={{ fontSize: "9px", letterSpacing: "0.38em" }}>
              {model.availability} · {model.city}
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
