import Image from "next/image";
import type { ModelConfig } from "@/lib/types";
import { CTAButtons } from "./CTAButtons";

export function Hero({ model }: { model: ModelConfig }) {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background photo */}
      <Image
        src={model.hero.src}
        alt={model.hero.alt}
        fill
        priority
        className="object-cover"
        style={{ objectPosition: "50% 15%" }}
        sizes="100vw"
      />

      {/* Warm radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(13,8,8,0.08) 0%, rgba(13,8,8,0.78) 100%)",
        }}
      />

      {/* Bottom fade — protects CTAs */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(11,11,12,1) 0%, rgba(11,11,12,0.65) 22%, transparent 50%)",
        }}
      />

      {/* Side vignettes */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(11,11,12,0.52) 0%, transparent 28%, transparent 72%, rgba(11,11,12,0.4) 100%)",
        }}
      />

      {/* Centered content */}
      <div className="relative flex flex-col items-center text-center px-6 pointer-events-none select-none">
        {/* City eyebrow */}
        <p
          className="text-xs uppercase tracking-[0.48em] font-sans mb-7"
          style={{ color: "rgba(242,237,230,0.32)" }}
        >
          {model.city}
        </p>

        {/* Thin vertical gold rule */}
        <div
          className="mb-7"
          style={{
            width: "1px",
            height: "52px",
            background:
              "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
            opacity: 0.65,
          }}
        />

        {/* Name — fills most of the viewport */}
        <h1
          className="font-display font-light tracking-tight text-fg leading-none"
          style={{ fontSize: "clamp(5rem, 18vw, 15rem)" }}
        >
          {model.name}
        </h1>

        {/* Tagline */}
        <p
          className="font-display italic font-light mt-7 max-w-xs leading-relaxed"
          style={{
            fontSize: "clamp(0.9rem, 1.5vw, 1.15rem)",
            color: "rgba(242,237,230,0.42)",
            letterSpacing: "0.06em",
          }}
        >
          {model.tagline}
        </p>
      </div>

      {/* CTAs — pinned bottom-center */}
      <div className="absolute bottom-14 left-0 right-0 flex flex-col items-center gap-5">
        <CTAButtons contact={model.contact} size="md" />
        <p
          className="text-xs uppercase tracking-[0.24em] font-sans"
          style={{ color: "rgba(154,154,154,0.32)" }}
        >
          18+ · ID-verified · By appointment only
        </p>
      </div>

      {/* Scroll indicator — right side, vertical */}
      <div className="absolute bottom-10 right-8 hidden md:flex flex-col items-center gap-3">
        <p
          className="text-xs uppercase tracking-[0.22em] font-sans"
          style={{
            color: "rgba(200,169,106,0.35)",
            writingMode: "vertical-rl",
          }}
        >
          Scroll
        </p>
        <div
          className="w-px h-10"
          style={{
            animation: "hero-scroll-drop 2.2s ease-in-out infinite",
            background: "linear-gradient(to bottom, var(--color-accent), transparent)",
            opacity: 0.55,
          }}
        />
      </div>
    </section>
  );
}
