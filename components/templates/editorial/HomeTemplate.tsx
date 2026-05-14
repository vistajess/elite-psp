import Image from "next/image";
import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";

export function EditorialHome({
  model,
  bioExcerpt,
}: {
  model: ModelConfig;
  bioExcerpt: string;
}) {
  const { testimonials } = model;

  const marqueeSegment =
    `Dinner & Events  ·  ${model.city}  ·  By Appointment  ·  ◆  ·  Travel Companionship  ·  ${model.city}  ·  18+  ·  ◆  ·  `;

  return (
    <>
      {/* 1. HERO — magazine split: dark panel left, photo right */}
      <section
        className="relative flex flex-col md:flex-row overflow-hidden"
        style={{ minHeight: "100vh" }}
      >
        {/* Left panel: editorial text */}
        <div
          className="relative flex-none w-full md:w-[42%] lg:w-[38%] flex flex-col justify-between px-8 md:px-12 lg:px-16"
          style={{
            backgroundColor: "var(--color-surface)",
            paddingTop: "clamp(5rem, 10vw, 7rem)",
            paddingBottom: "clamp(3rem, 6vw, 5rem)",
          }}
        >
          {/* Top row */}
          <div className="flex items-start justify-between">
            <p
              className="font-sans uppercase text-muted/28"
              style={{ fontSize: "9px", letterSpacing: "0.48em" }}
            >
              {model.availability}
            </p>
            <p
              className="font-sans uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.45em", color: "rgba(242,237,230,0.16)" }}
            >
              18+
            </p>
          </div>

          {/* Name + tagline + CTA */}
          <div className="py-14 md:py-0">
            <p
              className="text-xs uppercase tracking-[0.45em] font-sans mb-5"
              style={{ color: "var(--color-accent)" }}
            >
              {model.city}
            </p>

            <h1
              className="font-display font-light text-fg leading-[0.9] mb-8"
              style={{ fontSize: "clamp(4.2rem, 8.5vw, 7.5rem)" }}
            >
              {model.name}
            </h1>

            <div className="flex items-center gap-5 mb-10">
              <div
                className="h-px w-10 flex-none"
                style={{ backgroundColor: "var(--color-accent)", opacity: 0.38 }}
              />
              <p
                className="font-display italic font-light text-muted/50"
                style={{ fontSize: "clamp(0.88rem, 1.1vw, 0.96rem)" }}
              >
                {model.tagline}
              </p>
            </div>

            <CTAButtons contact={model.contact} size="md" />
          </div>

          {/* Bottom: languages */}
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {model.languages.map((lang) => (
              <span
                key={lang}
                className="font-sans text-muted/28 uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.3em" }}
              >
                {lang}
              </span>
            ))}
          </div>

          {/* Right-edge separator */}
          <div
            className="absolute right-0 top-0 bottom-0 w-px hidden md:block"
            style={{
              background:
                "linear-gradient(to bottom, transparent, color-mix(in srgb, var(--color-accent) 18%, transparent) 30%, color-mix(in srgb, var(--color-accent) 18%, transparent) 70%, transparent)",
            }}
          />
        </div>

        {/* Right panel: full-bleed photo */}
        <div className="relative flex-1 min-h-[55vh] md:min-h-0 overflow-hidden">
          <Image
            src={model.hero.src}
            alt={model.hero.alt}
            fill
            priority
            className="object-cover transition-transform duration-3000 hover:scale-[1.03]"
            style={{ objectPosition: "60% 15%" }}
            sizes="(max-width: 768px) 100vw, 62vw"
          />
          {/* Blend left edge with panel */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, color-mix(in srgb, var(--color-surface) 40%, transparent) 0%, transparent 30%)",
            }}
          />
          {/* Bottom vignette */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to top, rgba(11,11,12,0.3) 0%, transparent 45%)",
            }}
          />
          {/* Scroll hint */}
          <div className="absolute bottom-12 right-8 hidden md:flex flex-col items-center gap-3">
            <p
              className="font-sans uppercase text-muted/28"
              style={{ fontSize: "9px", letterSpacing: "0.22em", writingMode: "vertical-rl" }}
            >
              Scroll
            </p>
            <div
              className="w-px h-10"
              style={{
                animation: "hero-scroll-drop 2.2s ease-in-out infinite",
                background: "linear-gradient(to bottom, var(--color-accent), transparent)",
                opacity: 0.42,
              }}
            />
          </div>
        </div>
      </section>

      {/* 2. MARQUEE BAND */}
      <div
        className="overflow-hidden py-3"
        style={{
          borderTop: "1px solid color-mix(in srgb, var(--color-accent) 12%, transparent)",
          borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 12%, transparent)",
          backgroundColor: "var(--color-surface)",
        }}
      >
        <p
          className="flex whitespace-nowrap text-xs uppercase tracking-[0.3em] font-sans"
          style={{
            animation: "marquee 36s linear infinite",
            color: "color-mix(in srgb, var(--color-accent) 45%, transparent)",
          }}
          aria-hidden
        >
          <span className="flex-none">{marqueeSegment}{marqueeSegment}</span>
          <span className="flex-none">{marqueeSegment}{marqueeSegment}</span>
        </p>
      </div>

      {/* 3. INTRO QUOTE */}
      {bioExcerpt && (
        <section className="section-pad">
          <div className="content-width max-w-4xl">
            <FadeIn>
              <p
                className="font-display font-light leading-none select-none mb-10"
                style={{
                  fontSize: "clamp(3rem, 5vw, 4rem)",
                  color: "color-mix(in srgb, var(--color-accent) 13%, transparent)",
                }}
              >
                02
              </p>
              <p
                className="font-display italic font-light text-fg/88 leading-[1.65]"
                style={{ fontSize: "clamp(1.55rem, 3.2vw, 2.7rem)" }}
              >
                &ldquo;{bioExcerpt}&rdquo;
              </p>
              <div className="mt-10 flex items-center gap-5">
                <div
                  className="h-px flex-none w-12"
                  style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 38%, transparent)" }}
                />
                <Link
                  href="/about"
                  className="link-underline text-xs uppercase tracking-[0.26em] font-sans"
                  style={{ color: "var(--color-accent)" }}
                >
                  Read more
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* 4. ABOUT — full-bleed photo, text overlaid left */}
      <section className="relative overflow-hidden" style={{ minHeight: "min(85vh, 780px)" }}>
        <Image
          src={model.gallery[0]?.src ?? model.hero.src}
          alt={model.name}
          fill
          className="object-cover transition-transform duration-2000 hover:scale-[1.03]"
          style={{ objectPosition: "50% 18%" }}
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(11,11,12,0.97) 0%, rgba(11,11,12,0.9) 28%, rgba(11,11,12,0.5) 55%, rgba(11,11,12,0.1) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(11,11,12,0.55) 0%, transparent 40%)" }}
        />

        <div
          className="relative content-width flex items-center"
          style={{ minHeight: "min(85vh, 780px)" }}
        >
          <div className="max-w-sm py-20">
            <FadeIn>
              <p
                className="font-display font-light leading-none select-none mb-8"
                style={{
                  fontSize: "clamp(4rem, 7vw, 6rem)",
                  color: "color-mix(in srgb, var(--color-accent) 9%, transparent)",
                }}
              >
                01
              </p>
              <p
                className="text-xs uppercase tracking-[0.32em] font-sans mb-5"
                style={{ color: "var(--color-accent)" }}
              >
                About me
              </p>
              <h2
                className="font-display font-light text-fg leading-tight mb-6"
                style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}
              >
                {model.name}
              </h2>
              <div
                className="w-10 h-px mb-8"
                style={{ backgroundColor: "var(--color-accent)", opacity: 0.5 }}
              />
              <div className="flex flex-wrap gap-2 mb-9">
                {[`Age ${model.age}`, model.city, ...model.languages].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs uppercase tracking-[0.12em] text-muted/60 px-3 py-1.5"
                    style={{
                      border: "1px solid color-mix(in srgb, var(--color-accent) 15%, transparent)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href="/about"
                className="link-underline text-xs uppercase tracking-[0.2em] font-sans"
                style={{ color: "var(--color-accent)" }}
              >
                About me →
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 5. SERVICES */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="content-width">
          <FadeIn>
            <div
              className="flex items-end justify-between mb-10 pb-4"
              style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 11%, transparent)" }}
            >
              <div>
                <p className="text-xs uppercase tracking-[0.3em] font-sans mb-2" style={{ color: "var(--color-accent)" }}>
                  Services
                </p>
                <p
                  className="font-display italic font-light text-muted/50"
                  style={{ fontSize: "clamp(1rem, 1.4vw, 1.1rem)" }}
                >
                  Thoughtfully offered, clearly defined.
                </p>
              </div>
              <Link
                href="/services"
                className="link-underline text-xs uppercase tracking-[0.15em] font-sans text-muted/50 shrink-0 ml-8"
              >
                All rates →
              </Link>
            </div>
          </FadeIn>

          {model.services.map((s, i) => (
            <FadeIn key={i} delay={i * 110}>
              <Link
                href="/services"
                className="group relative flex items-start md:items-center justify-between gap-6 py-6 md:py-9 transition-colors"
                style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
              >
                {/* Animated left accent bar */}
                <span
                  className="absolute left-0 top-0 bottom-0 w-px origin-top transition-transform duration-500 ease-out scale-y-0 group-hover:scale-y-100"
                  style={{ backgroundColor: "var(--color-accent)" }}
                  aria-hidden
                />

                <span
                  className="font-display font-light shrink-0 leading-none select-none hidden md:block mt-0.5"
                  style={{
                    fontSize: "clamp(1.6rem, 2.4vw, 2rem)",
                    color: "color-mix(in srgb, var(--color-accent) 15%, transparent)",
                    transition: "color 0.4s",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="flex-1 pl-1 md:pl-0">
                  <h3
                    className="font-display font-normal text-fg group-hover:text-fg/75 transition-colors mb-1.5"
                    style={{ fontSize: "clamp(1.2rem, 2vw, 1.6rem)" }}
                  >
                    {s.title}
                  </h3>
                  {s.description && (
                    <p className="text-muted/50 text-sm leading-relaxed max-w-lg hidden md:block transition-colors group-hover:text-muted/70">
                      {s.description}
                    </p>
                  )}
                </div>

                <div className="text-right shrink-0">
                  <p
                    className="font-display font-light"
                    style={{ fontSize: "clamp(1rem, 1.6vw, 1.3rem)", color: "var(--color-accent)" }}
                  >
                    from {formatPrice(s.from, s.currency)}
                  </p>
                  <p className="text-muted/40 text-xs uppercase tracking-[0.1em] mt-0.5">/ {s.unit}</p>
                </div>

                <span
                  className="text-muted/20 group-hover:text-muted/60 transition-all translate-x-0 group-hover:translate-x-2 hidden md:block"
                  aria-hidden
                >
                  →
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 6. GALLERY */}
      {model.gallery.length >= 4 && (
        <section className="section-pad pb-0 overflow-hidden">
          <FadeIn>
            <div className="content-width mb-8">
              <div className="flex items-end justify-between">
                <p className="text-xs uppercase tracking-[0.3em] font-sans" style={{ color: "var(--color-accent)" }}>
                  Gallery
                </p>
                <Link
                  href="/gallery"
                  className="link-underline text-xs uppercase tracking-[0.15em] font-sans text-muted/50"
                >
                  View all →
                </Link>
              </div>
            </div>
          </FadeIn>

          {/* Mobile filmstrip */}
          <div
            className="lg:hidden flex gap-1 overflow-x-auto scrollbar-none snap-x snap-mandatory"
            style={{
              paddingLeft: "max(1.5rem, calc(50vw - 600px))",
              paddingRight: "max(1.5rem, calc(50vw - 600px))",
              paddingBottom: "var(--spacing-section)",
            }}
          >
            {model.gallery.slice(0, 8).map((photo, i) => (
              <div
                key={i}
                className="relative shrink-0 snap-start overflow-hidden"
                style={{ width: "clamp(200px, 52vw, 340px)", height: "clamp(290px, 75vw, 490px)" }}
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-1400 hover:scale-105"
                  style={{ objectPosition: "50% 18%" }}
                  sizes="55vw"
                />
              </div>
            ))}
          </div>

          {/* Desktop editorial grid */}
          <FadeIn delay={100}>
            <div
              className="hidden lg:grid gap-0.5 content-width mx-auto"
              style={{
                gridTemplateColumns: "2fr 1fr",
                gridTemplateRows: "repeat(3, 1fr)",
                height: "clamp(420px, 52vw, 680px)",
                marginBottom: "var(--spacing-section)",
              }}
            >
              <div className="relative overflow-hidden group" style={{ gridRow: "1 / 4" }}>
                <Image
                  src={model.gallery[1]?.src ?? model.gallery[0].src}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-1400 group-hover:scale-105"
                  style={{ objectPosition: "50% 18%" }}
                  sizes="(max-width: 1200px) 66vw, 800px"
                />
                {/* Warm tint on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--color-accent) 10%, transparent), transparent 60%)" }}
                />
              </div>

              {model.gallery.slice(2, 5).map((photo, i) => (
                <div key={i} className="relative overflow-hidden group">
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-1400 group-hover:scale-105"
                    style={{ objectPosition: "50% 18%" }}
                    sizes="(max-width: 1200px) 34vw, 400px"
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ background: "color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
                  />
                </div>
              ))}
            </div>
          </FadeIn>
        </section>
      )}

      {/* 7. TESTIMONIAL */}
      {testimonials && testimonials.length > 0 && (
        <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
          <div className="content-width max-w-3xl mx-auto text-center">
            <FadeIn>
              <p
                className="font-display select-none leading-none mb-3"
                style={{
                  fontSize: "clamp(5rem, 10vw, 9rem)",
                  color: "color-mix(in srgb, var(--color-accent) 17%, transparent)",
                  lineHeight: 0.72,
                }}
                aria-hidden
              >
                &ldquo;
              </p>

              <p
                className="font-display font-light italic text-fg/82 leading-relaxed mb-9"
                style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)" }}
              >
                {testimonials[0].quote}
              </p>

              <div className="flex items-center justify-center gap-5">
                <div
                  className="h-px w-10 shrink-0"
                  style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 30%, transparent)" }}
                />
                <p className="text-xs uppercase tracking-[0.26em] text-muted/50">
                  {testimonials[0].firstName}, {testimonials[0].city}
                </p>
                <div
                  className="h-px w-10 shrink-0"
                  style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 30%, transparent)" }}
                />
              </div>

              {testimonials[1] && (
                <div
                  className="mt-14 pt-10"
                  style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
                >
                  <p
                    className="font-display font-light italic text-muted/52 leading-relaxed mb-5"
                    style={{ fontSize: "clamp(0.95rem, 1.7vw, 1.2rem)" }}
                  >
                    &ldquo;{testimonials[1].quote}&rdquo;
                  </p>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted/35">
                    {testimonials[1].firstName}, {testimonials[1].city}
                  </p>
                </div>
              )}
            </FadeIn>
          </div>
        </section>
      )}

      {/* 8. CTA */}
      <section className="relative overflow-hidden section-pad">
        {model.gallery[5] && (
          <>
            <Image
              src={model.gallery[5].src}
              alt=""
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, rgba(11,11,12,0.97) 30%, rgba(13,8,8,0.93) 100%)" }}
            />
          </>
        )}
        <div className="relative content-width max-w-xl mx-auto text-center">
          <FadeIn>
            <p
              className="text-xs uppercase tracking-[0.42em] font-sans mb-8"
              style={{ color: "var(--color-accent)" }}
            >
              By appointment only
            </p>
            <h2
              className="font-display font-light text-fg leading-tight mb-6"
              style={{ fontSize: "clamp(3rem, 7.5vw, 6.5rem)" }}
            >
              Let&apos;s talk
            </h2>
            <div
              className="w-px mx-auto mb-8"
              style={{
                height: "44px",
                background: "linear-gradient(to bottom, var(--color-accent), transparent)",
                opacity: 0.4,
              }}
            />
            <p
              className="font-display italic font-light text-muted/60 mb-10 leading-relaxed max-w-xs mx-auto"
              style={{ fontSize: "clamp(1rem, 1.5vw, 1.1rem)" }}
            >
              Reach out directly. I respond to genuine inquiries within 24 hours.
            </p>
            <div className="flex justify-center">
              <CTAButtons contact={model.contact} size="lg" />
            </div>
            <div
              className="mt-12 pt-7"
              style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 9%, transparent)" }}
            >
              <p className="text-xs uppercase tracking-[0.26em] font-sans text-muted/30">
                {model.availability} · {model.city}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
