import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { Dot } from "../Dot";
import { SectionLabel } from "../SectionLabel";

export function ManifestoSection() {
  return (
    <section
      className="relative section-pad overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 110% 70% at 50% 0%, rgba(28, 42, 72, 0.38) 0%, var(--color-canvas) 62%)",
        borderTop: "1px solid rgba(60, 90, 140, 0.12)",
        borderBottom: "1px solid rgba(60, 90, 140, 0.12)",
      }}
    >
      {/* Aurora — cool slate-blue palette echoing the hero */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* Primary — large steel-blue bloom, top centre */}
        <div
          className="absolute"
          style={{
            width: "60%",
            height: "70%",
            top: "-20%",
            left: "20%",
            background:
              "radial-gradient(ellipse, rgba(52, 82, 138, 0.22) 0%, rgba(30, 50, 100, 0.08) 55%, transparent 75%)",
            filter: "blur(56px)",
            animation: "aurora-drift 22s ease-in-out infinite",
          }}
        />
        {/* Secondary — deep indigo, bottom right */}
        <div
          className="absolute"
          style={{
            width: "50%",
            height: "60%",
            bottom: "-15%",
            right: "5%",
            background:
              "radial-gradient(ellipse, rgba(35, 55, 105, 0.18) 0%, rgba(20, 35, 75, 0.06) 60%, transparent 78%)",
            filter: "blur(64px)",
            animation: "aurora-drift 30s ease-in-out infinite reverse",
          }}
        />
        {/* Tertiary — ice-blue accent, mid left */}
        <div
          className="absolute"
          style={{
            width: "40%",
            height: "52%",
            top: "30%",
            left: "-8%",
            background:
              "radial-gradient(ellipse, rgba(75, 110, 165, 0.14) 0%, rgba(50, 80, 130, 0.05) 62%, transparent 80%)",
            filter: "blur(52px)",
            animation: "aurora-drift 36s ease-in-out infinite",
            animationDelay: "-12s",
          }}
        />
        {/* Quaternary — faint purple-slate, centre right — adds depth */}
        <div
          className="absolute"
          style={{
            width: "35%",
            height: "45%",
            top: "45%",
            right: "15%",
            background:
              "radial-gradient(ellipse, rgba(65, 55, 120, 0.10) 0%, transparent 72%)",
            filter: "blur(48px)",
            animation: "aurora-drift 26s ease-in-out infinite reverse",
            animationDelay: "-6s",
          }}
        />
      </div>

      {/* Faint cool-slate top-rule */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, transparent 8%, rgba(75, 110, 175, 0.18) 40%, rgba(75, 110, 175, 0.18) 60%, transparent 92%)",
        }}
      />

      <div className="relative content-width">
        {/* Label row */}
        <FadeIn>
          <div className="flex items-center gap-8 mb-12 md:mb-16">
            <SectionLabel>The standard</SectionLabel>
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(to right, rgba(60, 90, 140, 0.22), transparent)",
              }}
            />
            <Dot />
          </div>
        </FadeIn>

        {/* Staircase heading */}
        <FadeIn delay={60}>
          <h2
            className="font-display italic font-light leading-[0.88]"
            style={{
              fontSize: "clamp(5rem, 14vw, 13rem)",
              letterSpacing: "-0.03em",
              color: "var(--color-fg)",
            }}
          >
            Beyond
            <br />
            <span style={{ paddingLeft: "clamp(1.8rem, 5.5vw, 5.5rem)" }}>the</span>
            <br />
            <span style={{ paddingLeft: "clamp(3.6rem, 11vw, 11rem)" }}>ordinary.</span>
          </h2>
        </FadeIn>

        {/* Divider — slate-tinted */}
        <div
          className="my-12 md:my-16 h-px"
          style={{
            background:
              "linear-gradient(to right, rgba(60, 90, 140, 0.28) 0%, rgba(60, 90, 140, 0.10) 50%, transparent 100%)",
          }}
        />

        {/* Body + pull-quote */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          <FadeIn delay={140}>
            <div className="space-y-5">
              <p
                className="font-display italic font-light leading-[1.72]"
                style={{
                  fontSize: "clamp(1.05rem, 1.8vw, 1.3rem)",
                  color: "color-mix(in srgb, var(--color-fg) 68%, transparent)",
                }}
              >
                Elite PSP is a curated directory of premium companions — thoughtfully selected for their sophistication, intelligence, and absolute discretion.
              </p>
              <p
                className="font-sans leading-[1.86]"
                style={{
                  fontSize: "0.875rem",
                  color: "color-mix(in srgb, var(--color-muted) 55%, transparent)",
                }}
              >
                We exist at the intersection of culture and connection. Whether for an intimate dinner, a cultural event, or extended international travel, our companions bring grace, warmth, and genuine engagement to every encounter.
              </p>
              <div className="pt-3">
                <Link
                  href="/browse"
                  className="link-underline font-sans uppercase"
                  style={{ fontSize: "9px", letterSpacing: "0.38em", color: "var(--color-accent)" }}
                >
                  Explore our selection →
                </Link>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={220}>
            <div
              className="md:pl-12"
              style={{ borderLeft: "1px solid rgba(65, 95, 150, 0.22)" }}
            >
              <span
                className="font-display italic font-light block mb-3 select-none"
                style={{
                  fontSize: "4rem",
                  lineHeight: 1,
                  color: "rgba(70, 105, 165, 0.20)",
                  letterSpacing: "-0.04em",
                }}
                aria-hidden
              >
                &ldquo;
              </span>
              <p
                className="font-display italic font-light leading-[1.65]"
                style={{
                  fontSize: "clamp(1.25rem, 2.1vw, 1.8rem)",
                  color: "color-mix(in srgb, var(--color-fg) 48%, rgba(90, 130, 200, 0.6))",
                }}
              >
                Refinement is not a detail — it is the foundation upon which every encounter is built.
              </p>
              <div
                className="mt-8 h-px w-8"
                style={{ background: "rgba(75, 110, 165, 0.35)" }}
              />
              <p
                className="font-sans uppercase mt-4"
                style={{
                  fontSize: "9px",
                  letterSpacing: "0.5em",
                  color: "rgba(120, 155, 210, 0.28)",
                }}
              >
                Elite PSP
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
