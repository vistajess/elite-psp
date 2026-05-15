import Image from "next/image";
import Link from "next/link";
import type { ModelConfig } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";

function OrnamentalDot() {
  return (
    <span
      className="shrink-0"
      style={{ color: "color-mix(in srgb, var(--color-accent) 35%, transparent)", fontSize: "7px" }}
    >
      ◆
    </span>
  );
}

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
      {/* ── 1. HERO — asymmetric, name anchored bottom-left ── */}
      <section className="relative h-screen min-h-160 overflow-hidden">
        <Image
          src={model.hero.src}
          alt={model.hero.alt}
          fill
          priority
          className="object-cover"
          style={{ objectPosition: "55% 15%", transform: "scale(1.02)" }}
          sizes="100vw"
        />

        {/* Gradient: soft center, dark bottom-left anchor for text */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(11,11,12,0.96) 0%, rgba(11,11,12,0.45) 38%, rgba(11,11,12,0.08) 70%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(11,11,12,0.52) 0%, transparent 55%)",
          }}
        />

        {/* Top-left: city label */}
        <div className="absolute top-10 left-8 md:left-14 flex items-center gap-4">
          <div
            className="h-px w-8 flex-none"
            style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 48%, transparent))" }}
          />
          <p
            className="font-sans uppercase"
            style={{ fontSize: "9px", letterSpacing: "0.6em", color: "color-mix(in srgb, var(--color-accent) 55%, transparent)" }}
          >
            {model.city}
          </p>
        </div>

        {/* Thin vertical ornament bar — far right */}
        <div
          className="absolute top-0 bottom-0 right-10 w-px hidden md:block pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent 10%, color-mix(in srgb, var(--color-accent) 14%, transparent) 50%, transparent 90%)" }}
        />

        {/* Bottom-left: name + tagline */}
        <div className="absolute bottom-0 left-0 right-0 px-8 md:px-14 pb-10 md:pb-14">
          <p
            className="font-display italic font-light mb-3 select-none"
            style={{ fontSize: "clamp(0.85rem, 1.3vw, 1rem)", color: "color-mix(in srgb, var(--color-fg) 42%, transparent)", letterSpacing: "0.02em" }}
          >
            {model.tagline}
          </p>
          <h1
            className="font-display italic font-light text-fg leading-none mb-8 select-none"
            style={{ fontSize: "clamp(4.5rem, 12vw, 10rem)", letterSpacing: "-0.02em" }}
          >
            {model.name}
          </h1>
          <div className="flex items-center gap-6 flex-wrap">
            <CTAButtons contact={model.contact} size="md" />
            <p
              className="font-sans uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.42em", color: "rgba(154,154,154,0.3)" }}
            >
              18+ · By appointment
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. DATA STRIP — city · age · languages ── */}
      <section
        style={{ backgroundColor: "var(--color-surface)", borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
      >
        <div
          className="content-width flex flex-wrap items-center gap-4 py-5"
          style={{ minHeight: "3.5rem" }}
        >
          {[
            model.city,
            `${model.age} years`,
            ...model.languages,
            model.availability,
          ].map((item, i, arr) => (
            <span key={i} className="flex items-center gap-4">
              <span
                className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.38em", color: "color-mix(in srgb, var(--color-muted) 55%, transparent)" }}
              >
                {item}
              </span>
              {i < arr.length - 1 && <OrnamentalDot />}
            </span>
          ))}
        </div>
      </section>

      {/* ── 3. PULL QUOTE — editorial full-width ── */}
      {bioExcerpt && (
        <section className="section-pad">
          <div className="content-width max-w-4xl mx-auto">
            <FadeIn>
              <div
                className="flex items-start gap-6 md:gap-10 mb-10"
              >
                <div
                  className="h-px mt-6 flex-none w-14 hidden md:block"
                  style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 30%, transparent)" }}
                />
                <p
                  className="font-display italic font-light text-fg leading-[1.65]"
                  style={{ fontSize: "clamp(1.45rem, 2.8vw, 2.2rem)" }}
                >
                  &ldquo;{bioExcerpt}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-6 pl-0 md:pl-20">
                <div
                  className="h-px flex-none w-6"
                  style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 35%, transparent)" }}
                />
                <Link
                  href="/about"
                  className="link-underline font-sans uppercase"
                  style={{ fontSize: "9px", letterSpacing: "0.38em", color: "var(--color-accent)" }}
                >
                  Full biography
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 4. PORTRAIT FEATURE — asymmetric photo + about info ── */}
      <section
        className="section-pad"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="content-width">
          <div className="grid grid-cols-1 md:grid-cols-[5fr_4fr] gap-12 md:gap-20 items-center">

            {/* Left: refined text block */}
            <FadeIn>
              <p
                className="font-sans uppercase mb-5"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
              >
                About me
              </p>
              <h2
                className="font-display italic font-light text-fg leading-none mb-8"
                style={{ fontSize: "clamp(3rem, 7vw, 6rem)", letterSpacing: "-0.025em" }}
              >
                {model.name}
              </h2>

              {/* Dot-leader stats */}
              <div className="space-y-4 mb-10">
                {[
                  { label: "Based in", value: model.city },
                  { label: "Languages", value: model.languages.join(", ") },
                  { label: "Available", value: model.availability },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-end gap-2">
                    <span
                      className="font-sans uppercase shrink-0"
                      style={{ fontSize: "9px", letterSpacing: "0.22em", color: "color-mix(in srgb, var(--color-muted) 55%, transparent)" }}
                    >
                      {label}
                    </span>
                    <span
                      className="flex-1 mb-0.5"
                      style={{ borderBottom: "1px dotted color-mix(in srgb, var(--color-accent) 18%, transparent)" }}
                    />
                    <span
                      className="font-sans shrink-0"
                      style={{ fontSize: "0.875rem", color: "var(--color-fg)" }}
                    >
                      {value}
                    </span>
                  </div>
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

            {/* Right: portrait with soft vignette */}
            <FadeIn delay={80}>
              {model.gallery[0] && (
                <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                  <Image
                    src={model.gallery[0].src}
                    alt={model.name}
                    fill
                    className="object-cover"
                    style={{ objectPosition: "55% 15%" }}
                    sizes="(max-width: 768px) 100vw, 42vw"
                  />
                  {/* Soft vignette */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: "radial-gradient(ellipse at center, transparent 55%, rgba(11,11,12,0.38) 100%)",
                    }}
                  />
                  {/* Bottom accent line */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-px"
                    style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 28%, transparent)" }}
                  />
                </div>
              )}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 5. SERVICES — tabular row layout ── */}
      <section className="section-pad">
        <div className="content-width">
          <FadeIn>
            <div className="flex items-baseline justify-between mb-10"
              style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 10%, transparent)", paddingBottom: "1.25rem" }}>
              <p
                className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
              >
                Services
              </p>
              <p
                className="font-display italic font-light"
                style={{ fontSize: "clamp(0.85rem, 1.2vw, 1rem)", color: "color-mix(in srgb, var(--color-muted) 48%, transparent)" }}
              >
                Thoughtfully offered.
              </p>
            </div>
          </FadeIn>

          <div className="space-y-0">
            {model.services.map((s, i) => (
              <FadeIn key={i} delay={i * 80}>
                <Link
                  href="/services"
                  className="group flex items-center gap-4 py-6"
                  style={{ borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 7%, transparent)" }}
                >
                  {/* Number */}
                  <span
                    className="font-display italic font-light shrink-0 select-none"
                    style={{
                      fontSize: "0.8rem",
                      color: "color-mix(in srgb, var(--color-accent) 32%, transparent)",
                      minWidth: "1.75rem",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Title */}
                  <h3
                    className="font-display italic font-light text-fg group-hover:text-fg/90 transition-colors shrink-0"
                    style={{ fontSize: "clamp(1.05rem, 1.6vw, 1.35rem)" }}
                  >
                    {s.title}
                  </h3>

                  {/* Dot leader */}
                  <div
                    className="flex-1 mx-4"
                    style={{ borderBottom: "1px dotted color-mix(in srgb, var(--color-accent) 14%, transparent)" }}
                  />

                  {/* Price */}
                  <div className="text-right shrink-0">
                    <span
                      className="font-display font-light"
                      style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.2rem)", color: "var(--color-accent)" }}
                    >
                      {formatPrice(s.from, s.currency)}
                    </span>
                    <span
                      className="font-sans ml-1.5"
                      style={{ fontSize: "9px", letterSpacing: "0.1em", color: "color-mix(in srgb, var(--color-muted) 38%, transparent)" }}
                    >
                      / {s.unit}
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={model.services.length * 80 + 60}>
            <div className="mt-7 flex justify-end">
              <Link
                href="/services"
                className="link-underline font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.32em", color: "color-mix(in srgb, var(--color-accent) 55%, transparent)" }}
              >
                Full rate card →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 6. GALLERY MOSAIC — 1 tall portrait + 2 stacked ── */}
      {model.gallery.length >= 3 && (
        <section
          className="section-pad pt-0"
          style={{ backgroundColor: "var(--color-surface)" }}
        >
          <FadeIn>
            <div className="content-width flex items-center justify-between mb-7">
              <p
                className="font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
              >
                Gallery
              </p>
              <Link
                href="/gallery"
                className="link-underline font-sans uppercase"
                style={{ fontSize: "9px", letterSpacing: "0.3em", color: "color-mix(in srgb, var(--color-accent) 50%, transparent)" }}
              >
                View all →
              </Link>
            </div>
          </FadeIn>

          <div className="content-width grid grid-cols-2 gap-1" style={{ gridTemplateRows: "1fr 1fr" }}>
            {/* Left: tall portrait spanning both rows */}
            <FadeIn className="row-span-2">
              <div className="relative overflow-hidden group h-full" style={{ minHeight: "480px" }}>
                <Image
                  src={model.gallery[0].src}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-2000 group-hover:scale-[1.04]"
                  style={{ objectPosition: "55% 15%" }}
                  sizes="50vw"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ backgroundColor: "rgba(11,11,12,0.12)" }}
                />
              </div>
            </FadeIn>

            {/* Right top */}
            <FadeIn delay={70}>
              <div className="relative overflow-hidden group" style={{ aspectRatio: "4/3" }}>
                <Image
                  src={model.gallery[1].src}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-2000 group-hover:scale-[1.04]"
                  style={{ objectPosition: "50% 25%" }}
                  sizes="50vw"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ backgroundColor: "rgba(11,11,12,0.12)" }}
                />
              </div>
            </FadeIn>

            {/* Right bottom */}
            <FadeIn delay={140}>
              <div className="relative overflow-hidden group" style={{ aspectRatio: "4/3" }}>
                <Image
                  src={model.gallery[2].src}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-2000 group-hover:scale-[1.04]"
                  style={{ objectPosition: "50% 25%" }}
                  sizes="50vw"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ backgroundColor: "rgba(11,11,12,0.12)" }}
                />
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 7. TESTIMONIAL — ghost initial, centered ── */}
      {testimonials && testimonials.length > 0 && (
        <section className="section-pad relative overflow-hidden">
          {/* Ghost initial behind the quote */}
          <div
            className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
            aria-hidden
          >
            <span
              className="font-display italic font-light leading-none"
              style={{
                fontSize: "clamp(14rem, 40vw, 32rem)",
                color: "color-mix(in srgb, var(--color-accent) 4%, transparent)",
                lineHeight: 1,
              }}
            >
              {testimonials[0].quote.charAt(0)}
            </span>
          </div>

          <div className="relative content-width max-w-2xl mx-auto text-center">
            <FadeIn>
              {/* Ornamental divider */}
              <div className="flex items-center justify-center gap-5 mb-10">
                <div
                  className="h-px w-12"
                  style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 22%, transparent))" }}
                />
                <OrnamentalDot />
                <div
                  className="h-px w-12"
                  style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 22%, transparent))" }}
                />
              </div>

              <p
                className="font-display italic font-light text-fg/80 leading-[1.75] mb-8"
                style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.75rem)" }}
              >
                &ldquo;{testimonials[0].quote}&rdquo;
              </p>

              <p className="font-sans uppercase" style={{ fontSize: "9px", letterSpacing: "0.44em", color: "color-mix(in srgb, var(--color-muted) 40%, transparent)" }}>
                {testimonials[0].firstName}&nbsp;&nbsp;·&nbsp;&nbsp;{testimonials[0].city}
              </p>

              {testimonials[1] && (
                <div
                  className="mt-12 pt-10"
                  style={{ borderTop: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)" }}
                >
                  <p
                    className="font-display italic font-light leading-relaxed mb-5"
                    style={{ fontSize: "clamp(0.9rem, 1.5vw, 1.15rem)", color: "color-mix(in srgb, var(--color-muted) 52%, transparent)" }}
                  >
                    &ldquo;{testimonials[1].quote}&rdquo;
                  </p>
                  <p className="font-sans uppercase" style={{ fontSize: "9px", letterSpacing: "0.38em", color: "color-mix(in srgb, var(--color-muted) 30%, transparent)" }}>
                    {testimonials[1].firstName}&nbsp;·&nbsp;{testimonials[1].city}
                  </p>
                </div>
              )}
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 8. CTA — horizontal split, display heading + buttons ── */}
      <section
        className="section-pad"
        style={{ backgroundColor: "var(--color-surface)", borderTop: "1px solid color-mix(in srgb, var(--color-accent) 10%, transparent)" }}
      >
        <div className="content-width">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 md:gap-16">
              {/* Left: ornament + heading */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="h-px w-8"
                    style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 35%, transparent)" }}
                  />
                  <p
                    className="font-sans uppercase"
                    style={{ fontSize: "9px", letterSpacing: "0.55em", color: "color-mix(in srgb, var(--color-accent) 55%, transparent)" }}
                  >
                    By appointment only
                  </p>
                </div>
                <h2
                  className="font-display italic font-light text-fg leading-none"
                  style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)", letterSpacing: "-0.025em" }}
                >
                  Let&apos;s meet.
                </h2>
              </div>

              {/* Right: CTA + location */}
              <div className="flex flex-col gap-5 md:items-end md:pb-2">
                <CTAButtons contact={model.contact} size="lg" />
                <p
                  className="font-sans uppercase"
                  style={{ fontSize: "9px", letterSpacing: "0.38em", color: "color-mix(in srgb, var(--color-muted) 30%, transparent)" }}
                >
                  {model.availability} · {model.city}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
