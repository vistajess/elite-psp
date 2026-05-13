import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import { model } from "@/lib/model";
import { Hero } from "@/components/Hero";
import { CTAButtons } from "@/components/CTAButtons";
import { FadeIn } from "@/components/FadeIn";

function getBioExcerpt(slug: string): string {
  try {
    const src = fs.readFileSync(
      path.join(process.cwd(), "content", slug, "bio.mdx"),
      "utf-8"
    );
    return (
      src
        .split("\n")
        .filter((l) => l.trim() && !l.startsWith("#") && l.trim() !== "---")
        .at(0) ?? ""
    );
  } catch {
    return "";
  }
}

function formatPrice(amount: number, currency: string) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function HomePage() {
  const { testimonials } = model;
  const bioExcerpt = getBioExcerpt(model.slug);

  const marqueeSegment =
    `Dinner & Events  ·  ${model.city}  ·  By Appointment  ·  ◆  ·  Travel Companionship  ·  ${model.city}  ·  18+  ·  ◆  ·  `;

  return (
    <>
      {/* ── 1. HERO ─────────────────────────────────────────── */}
      <Hero model={model} />

      {/* ── 2. MARQUEE BAND ─────────────────────────────────── */}
      <div
        className="overflow-hidden py-3"
        style={{
          borderTop: "1px solid color-mix(in srgb, var(--color-accent) 12%, transparent)",
          borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 12%, transparent)",
          backgroundColor: "var(--color-surface)",
        }}
      >
        {/* Two identical copies side-by-side; animation translates -50% for seamless loop */}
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

      {/* ── 3. INTRO QUOTE ──────────────────────────────────── */}
      {bioExcerpt && (
        <section className="section-pad">
          <div className="content-width max-w-4xl">
            <FadeIn>
              <p
                className="font-display font-light leading-none select-none mb-10"
                style={{
                  fontSize: "clamp(3rem, 5vw, 4rem)",
                  color: "color-mix(in srgb, var(--color-accent) 14%, transparent)",
                }}
              >
                02
              </p>

              <p
                className="font-display italic font-light text-fg/88 leading-[1.6]"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}
              >
                &ldquo;{bioExcerpt}&rdquo;
              </p>

              <div className="mt-10 flex items-center gap-5">
                <div
                  className="h-px flex-none w-12"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--color-accent) 35%, transparent)",
                  }}
                />
                <Link
                  href="/about"
                  className="link-underline text-xs uppercase tracking-[0.24em] font-sans"
                  style={{ color: "var(--color-accent)" }}
                >
                  Read more
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 4. ABOUT — full-bleed photo with editorial overlay ── */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: "min(85vh, 780px)" }}
      >
        <Image
          src={model.gallery[0]?.src ?? model.hero.src}
          alt={model.name}
          fill
          className="object-cover"
          style={{ objectPosition: "50% 18%" }}
          sizes="100vw"
        />

        {/* Left-to-right gradient — heavy on left for legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(11,11,12,0.97) 0%, rgba(11,11,12,0.88) 30%, rgba(11,11,12,0.45) 58%, rgba(11,11,12,0.12) 100%)",
          }}
        />
        {/* Bottom fade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(11,11,12,0.6) 0%, transparent 38%)",
          }}
        />

        {/* Text — left overlay */}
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
                  color: "color-mix(in srgb, var(--color-accent) 10%, transparent)",
                }}
              >
                01
              </p>

              <p
                className="text-xs uppercase tracking-[0.3em] font-sans mb-5"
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
                style={{
                  backgroundColor: "var(--color-accent)",
                  opacity: 0.55,
                }}
              />

              {/* Metadata chips */}
              <div className="flex flex-wrap gap-2 mb-9">
                {[`Age ${model.age}`, model.city, ...model.languages].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="text-xs uppercase tracking-[0.12em] text-muted/65 px-3 py-1.5"
                      style={{
                        border:
                          "1px solid color-mix(in srgb, var(--color-accent) 16%, transparent)",
                      }}
                    >
                      {tag}
                    </span>
                  )
                )}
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

      {/* ── 5. SERVICES ─────────────────────────────────────── */}
      <section
        className="section-pad"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="content-width">
          <FadeIn>
            <div
              className="flex items-end justify-between mb-12 pb-5"
              style={{
                borderBottom:
                  "1px solid color-mix(in srgb, var(--color-accent) 11%, transparent)",
              }}
            >
              <div>
                <p
                  className="text-xs uppercase tracking-[0.3em] font-sans mb-2"
                  style={{ color: "var(--color-accent)" }}
                >
                  Services
                </p>
                <p
                  className="font-display italic font-light text-muted/55"
                  style={{ fontSize: "clamp(1rem, 1.4vw, 1.1rem)" }}
                >
                  Thoughtfully offered, clearly defined.
                </p>
              </div>
              <Link
                href="/services"
                className="link-underline text-xs uppercase tracking-[0.15em] font-sans text-muted/55 shrink-0 ml-8"
              >
                All rates →
              </Link>
            </div>
          </FadeIn>

          {model.services.map((s, i) => (
            <FadeIn key={i} delay={i * 110}>
              <Link
                href="/services"
                className="group flex items-start md:items-center justify-between gap-6 py-9 md:py-11 transition-colors"
                style={{
                  borderBottom:
                    "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)",
                }}
              >
                {/* Number */}
                <span
                  className="font-display font-light shrink-0 leading-none select-none hidden md:block mt-0.5"
                  style={{
                    fontSize: "clamp(1.6rem, 2.4vw, 2rem)",
                    color:
                      "color-mix(in srgb, var(--color-accent) 16%, transparent)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Title + description */}
                <div className="flex-1">
                  <h3
                    className="font-display font-normal text-fg group-hover:text-fg/75 transition-colors mb-1.5"
                    style={{ fontSize: "clamp(1.2rem, 2vw, 1.6rem)" }}
                  >
                    {s.title}
                  </h3>
                  {s.description && (
                    <p className="text-muted/55 text-sm leading-relaxed max-w-lg hidden md:block">
                      {s.description}
                    </p>
                  )}
                </div>

                {/* Price */}
                <div className="text-right shrink-0">
                  <p
                    className="font-display font-light"
                    style={{
                      fontSize: "clamp(1rem, 1.6vw, 1.3rem)",
                      color: "var(--color-accent)",
                    }}
                  >
                    from {formatPrice(s.from, s.currency)}
                  </p>
                  <p className="text-muted/45 text-xs uppercase tracking-[0.1em] mt-0.5">
                    / {s.unit}
                  </p>
                </div>

                {/* Arrow */}
                <span
                  className="text-muted/25 group-hover:text-muted/65 transition-all translate-x-0 group-hover:translate-x-1.5 hidden md:block"
                  aria-hidden
                >
                  →
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── 6. GALLERY ───────────────────────────────────────── */}
      {model.gallery.length >= 4 && (
        <section className="section-pad pb-0 overflow-hidden">
          <FadeIn>
            <div className="content-width mb-8">
              <div className="flex items-end justify-between">
                <p
                  className="text-xs uppercase tracking-[0.3em] font-sans"
                  style={{ color: "var(--color-accent)" }}
                >
                  Gallery
                </p>
                <Link
                  href="/gallery"
                  className="link-underline text-xs uppercase tracking-[0.15em] font-sans text-muted/55"
                >
                  View all →
                </Link>
              </div>
            </div>
          </FadeIn>

          {/* ── Mobile / tablet: horizontal filmstrip ── */}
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
                  className="object-cover transition-transform duration-[1400ms] hover:scale-105"
                  style={{ objectPosition: "50% 18%" }}
                  sizes="55vw"
                />
              </div>
            ))}
          </div>

          {/* ── Desktop: editorial asymmetric grid ── */}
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
              {/* Left: tall portrait spanning all rows */}
              <div
                className="relative overflow-hidden group"
                style={{ gridRow: "1 / 4" }}
              >
                <Image
                  src={model.gallery[1]?.src ?? model.gallery[0].src}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  style={{ objectPosition: "50% 18%" }}
                  sizes="(max-width: 1200px) 66vw, 800px"
                />
              </div>

              {/* Right: 3 stacked portraits */}
              {model.gallery.slice(2, 5).map((photo, i) => (
                <div key={i} className="relative overflow-hidden group">
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                    style={{ objectPosition: "50% 18%" }}
                    sizes="(max-width: 1200px) 34vw, 400px"
                  />
                </div>
              ))}
            </div>
          </FadeIn>
        </section>
      )}

      {/* ── 7. TESTIMONIAL ───────────────────────────────────── */}
      {testimonials && testimonials.length > 0 && (
        <section
          className="section-pad"
          style={{ backgroundColor: "var(--color-surface)" }}
        >
          <div className="content-width max-w-3xl mx-auto text-center">
            <FadeIn>
              <p
                className="font-display select-none leading-none mb-3"
                style={{
                  fontSize: "clamp(5rem, 10vw, 9rem)",
                  color:
                    "color-mix(in srgb, var(--color-accent) 18%, transparent)",
                  lineHeight: 0.72,
                }}
                aria-hidden
              >
                &ldquo;
              </p>

              <p
                className="font-display font-light italic text-fg/82 leading-relaxed mb-9"
                style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.75rem)" }}
              >
                {testimonials[0].quote}
              </p>

              <div className="flex items-center justify-center gap-5">
                <div
                  className="h-px w-10 shrink-0"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--color-accent) 32%, transparent)",
                  }}
                />
                <p className="text-xs uppercase tracking-[0.24em] text-muted/55">
                  {testimonials[0].firstName}, {testimonials[0].city}
                </p>
                <div
                  className="h-px w-10 shrink-0"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--color-accent) 32%, transparent)",
                  }}
                />
              </div>

              {testimonials[1] && (
                <div
                  className="mt-14 pt-10"
                  style={{
                    borderTop:
                      "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)",
                  }}
                >
                  <p
                    className="font-display font-light italic text-muted/55 leading-relaxed mb-5"
                    style={{ fontSize: "clamp(0.95rem, 1.7vw, 1.2rem)" }}
                  >
                    &ldquo;{testimonials[1].quote}&rdquo;
                  </p>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted/38">
                    {testimonials[1].firstName}, {testimonials[1].city}
                  </p>
                </div>
              )}
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 8. CTA ───────────────────────────────────────────── */}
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
              style={{
                background:
                  "linear-gradient(135deg, rgba(11,11,12,0.97) 30%, rgba(13,8,8,0.93) 100%)",
              }}
            />
          </>
        )}

        <div className="relative content-width max-w-xl mx-auto text-center">
          <FadeIn>
            <p
              className="text-xs uppercase tracking-[0.4em] font-sans mb-8"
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

            {/* Vertical rule */}
            <div
              className="w-px mx-auto mb-8"
              style={{
                height: "44px",
                background:
                  "linear-gradient(to bottom, var(--color-accent), transparent)",
                opacity: 0.4,
              }}
            />

            <p
              className="font-display italic font-light text-muted/65 mb-10 leading-relaxed max-w-xs mx-auto"
              style={{ fontSize: "clamp(1rem, 1.5vw, 1.1rem)" }}
            >
              Reach out directly. I respond to genuine inquiries within 24 hours.
            </p>

            <div className="flex justify-center">
              <CTAButtons contact={model.contact} size="lg" />
            </div>

            <div
              className="mt-12 pt-7"
              style={{
                borderTop:
                  "1px solid color-mix(in srgb, var(--color-accent) 9%, transparent)",
              }}
            >
              <p className="text-xs uppercase tracking-[0.26em] font-sans text-muted/32">
                {model.availability} · {model.city}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
