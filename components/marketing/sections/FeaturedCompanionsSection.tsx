import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import type { FeaturedModel } from "@/lib/model";
import { FALLBACK } from "../constants";
import { SectionLabel } from "../SectionLabel";

export function FeaturedCompanionsSection({ companions }: { companions: FeaturedModel[] }) {
  const featured = companions.length > 0 ? companions.slice(0, 3) : FALLBACK;

  return (
    <section className="section-pad" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="content-width">
        <FadeIn>
          <div
            className="flex items-end justify-between mb-12"
            style={{
              borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 8%, transparent)",
              paddingBottom: "1.5rem",
            }}
          >
            <div>
              <SectionLabel>Featured</SectionLabel>
              <h2
                className="font-display italic font-light leading-none mt-3"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", letterSpacing: "-0.02em", color: "var(--color-fg)" }}
              >
                Companions
              </h2>
            </div>
            <Link
              href="/browse"
              className="link-underline font-sans uppercase hidden md:block"
              style={{ fontSize: "9px", letterSpacing: "0.3em", color: "color-mix(in srgb, var(--color-accent) 48%, transparent)" }}
            >
              Browse all →
            </Link>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {featured.map((c, i) => (
            <FadeIn key={c.slug} delay={i * 110}>
              <Link href={`/?slug=${c.slug}`} className="group block">
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: "3/4" }}
                >
                  <Image
                    src={c.heroSrc}
                    alt={c.heroAlt}
                    fill
                    className="object-cover transition-transform duration-2200 ease-out group-hover:scale-[1.05]"
                    style={{ objectPosition: "55% 15%" }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />

                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(11,11,12,0.88) 0%, rgba(11,11,12,0.3) 35%, transparent 62%)",
                    }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ backgroundColor: "rgba(11,11,12,0.12)" }}
                  />

                  <div
                    className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"
                    style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 50%, transparent)" }}
                  />

                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3
                      className="font-display italic font-light leading-none"
                      style={{ fontSize: "clamp(1.5rem, 2.4vw, 1.9rem)", color: "var(--color-fg)", letterSpacing: "-0.015em" }}
                    >
                      {c.name}
                    </h3>
                    <p
                      className="font-sans uppercase mt-1.5"
                      style={{ fontSize: "8px", letterSpacing: "0.36em", color: "color-mix(in srgb, var(--color-accent) 55%, transparent)" }}
                    >
                      {c.city}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 px-0.5">
                  <span
                    className="font-sans uppercase"
                    style={{ fontSize: "8px", letterSpacing: "0.26em", color: "color-mix(in srgb, var(--color-muted) 30%, transparent)" }}
                  >
                    {c.languages.join(" · ")}
                  </span>
                  <span
                    className="font-sans uppercase link-underline"
                    style={{ fontSize: "8px", letterSpacing: "0.26em", color: "color-mix(in srgb, var(--color-accent) 44%, transparent)" }}
                  >
                    View profile →
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={380}>
          <div className="mt-10 flex justify-center md:hidden">
            <Link
              href="/browse"
              className="link-underline font-sans uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.32em", color: "color-mix(in srgb, var(--color-accent) 48%, transparent)" }}
            >
              Browse all companions →
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
