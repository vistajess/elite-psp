import Image from "next/image";
import Link from "next/link";
import { Dot } from "../Dot";

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ animation: "page-enter 1.8s cubic-bezier(0.22, 1, 0.36, 1) both" }}
    >
      <Image
        id="hero-bg-img"
        src="https://images.pexels.com/photos/29736379/pexels-photo-29736379.jpeg?auto=compress&cs=tinysrgb&w=1920&fit=crop"
        alt=""
        fill
        priority
        className="object-cover"
        style={{
          objectPosition: "50% 35%",
          animation: "ken-burns 14s cubic-bezier(0.22, 1, 0.36, 1) both",
          filter: "brightness(0.82) saturate(0.65) hue-rotate(195deg) contrast(1.06)",
        }}
        sizes="100vw"
        aria-hidden
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 50% 42%, transparent 0%, rgba(11,11,12,0.18) 60%, rgba(11,11,12,0.82) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,11,12,0.72) 0%, transparent 22%, transparent 58%, rgba(11,11,12,0.95) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "rgba(38,10,18,0.42)" }}
      />

      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, transparent 5%, color-mix(in srgb, var(--color-accent) 24%, transparent) 35%, color-mix(in srgb, var(--color-accent) 24%, transparent) 65%, transparent 95%)",
        }}
      />

      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(11,11,12,0.72) 0%, transparent 100%)" }}
        />
        <div className="relative content-width flex items-center justify-center gap-12 py-7 pointer-events-auto">
          <Link
            href="/browse"
            className="mkt-nav-link link-underline font-sans uppercase"
            style={{ fontSize: "9px", letterSpacing: "0.44em" }}
          >
            Companions
          </Link>

          <Link href="/" className="flex items-center gap-3 select-none group">
            <div
              className="h-px w-5 transition-all duration-500 group-hover:w-7"
              style={{ background: "color-mix(in srgb, var(--color-accent) 45%, transparent)" }}
            />
            <span
              className="font-sans uppercase transition-colors duration-350"
              style={{ fontSize: "9px", letterSpacing: "0.62em", color: "color-mix(in srgb, var(--color-accent) 68%, transparent)" }}
            >
              Elite PSP
            </span>
            <div
              className="h-px w-5 transition-all duration-500 group-hover:w-7"
              style={{ background: "color-mix(in srgb, var(--color-accent) 45%, transparent)" }}
            />
          </Link>

          <Link
            href="/contact"
            className="mkt-nav-link link-underline font-sans uppercase"
            style={{ fontSize: "9px", letterSpacing: "0.44em" }}
          >
            Enquiry
          </Link>
        </div>
      </header>

      <div className="relative flex-1 flex flex-col items-center justify-center text-center px-6 z-10">
        <p
          className="font-sans uppercase mb-10"
          style={{ fontSize: "9px", letterSpacing: "0.72em", color: "color-mix(in srgb, var(--color-accent) 52%, transparent)" }}
        >
          A private circle
        </p>

        <h1
          className="font-display italic font-light select-none"
          style={{
            fontSize: "clamp(6.5rem, 22vw, 19rem)",
            letterSpacing: "-0.025em",
            color: "var(--color-fg)",
            lineHeight: 0.88,
            animation: "ghost-drift 20s ease-in-out infinite",
          }}
        >
          elite
        </h1>

        <div className="flex items-center gap-6 mt-7">
          <div
            className="h-px w-14"
            style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-accent) 35%, transparent))" }}
          />
          <span
            className="font-sans uppercase"
            style={{ fontSize: "8px", letterSpacing: "0.72em", color: "color-mix(in srgb, var(--color-accent) 50%, transparent)" }}
          >
            PSP
          </span>
          <div
            className="h-px w-14"
            style={{ background: "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-accent) 35%, transparent))" }}
          />
        </div>

        <p
          className="font-display italic font-light mt-10 max-w-sm mx-auto"
          style={{
            fontSize: "clamp(1rem, 2vw, 1.4rem)",
            color: "color-mix(in srgb, var(--color-fg) 40%, transparent)",
            lineHeight: 1.72,
          }}
        >
          Refined companionship for the discerning.
        </p>

        <div className="flex items-center gap-9 mt-14">
          <Link
            href="/browse"
            className="font-sans uppercase"
            style={{
              fontSize: "9px",
              letterSpacing: "0.44em",
              color: "var(--color-accent)",
              borderBottom: "1px solid color-mix(in srgb, var(--color-accent) 30%, transparent)",
              paddingBottom: "3px",
            }}
          >
            View Companions
          </Link>
          <Dot />
          <Link
            href="/contact"
            className="font-sans uppercase"
            style={{
              fontSize: "9px",
              letterSpacing: "0.44em",
              color: "color-mix(in srgb, var(--color-fg) 42%, transparent)",
            }}
          >
            Private Enquiry
          </Link>
        </div>
      </div>

      <div className="relative z-10 pb-12 flex flex-col items-center gap-3">
        <div
          className="w-px h-12 overflow-hidden relative"
          style={{ background: "color-mix(in srgb, var(--color-accent) 9%, transparent)" }}
        >
          <div
            className="absolute top-0 left-0 w-full"
            style={{
              height: "40%",
              background: "linear-gradient(to bottom, transparent, var(--color-accent))",
              animation: "hero-scroll-drop 2.1s cubic-bezier(0.22, 1, 0.36, 1) infinite",
              opacity: 0.55,
            }}
          />
        </div>
        <span
          className="font-sans uppercase"
          style={{ fontSize: "7px", letterSpacing: "0.42em", color: "color-mix(in srgb, var(--color-muted) 22%, transparent)" }}
        >
          Scroll
        </span>
      </div>

      <div
        className="absolute top-0 bottom-0 right-12 w-px hidden xl:block pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent 12%, color-mix(in srgb, var(--color-accent) 12%, transparent) 50%, transparent 88%)",
        }}
      />
    </section>
  );
}
