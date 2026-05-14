import Image from "next/image";
import type { PageHeaderProps } from "../types";
import { TOP } from "../shared";

export function CinematicPageHeader({ label, title, photo }: PageHeaderProps) {
  if (photo?.src) return (
    <section className="relative overflow-hidden" style={{ minHeight: "clamp(320px, 50vw, 560px)" }}>
      <Image src={photo.src} alt="" fill className="object-cover" style={{ objectPosition: "50% 18%" }} sizes="100vw" priority />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(105deg, rgba(11,11,12,0.98) 0%, rgba(11,11,12,0.9) 22%, rgba(11,11,12,0.52) 52%, rgba(11,11,12,0.12) 80%, transparent 100%)" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(11,11,12,0.8) 0%, transparent 60%)" }}
      />
      <div className="absolute inset-x-0 bottom-0 pb-12 md:pb-16">
        <div className="content-width">
          <p
            className="font-display font-normal leading-none select-none mb-4"
            style={{ fontSize: "clamp(3.5rem, 7vw, 6rem)", color: "color-mix(in srgb, var(--color-accent) 6%, transparent)", lineHeight: 0.88 }}
          >
            01
          </p>
          <p className="font-sans uppercase mb-3" style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}>
            {label}
          </p>
          <h1 className="font-display font-normal italic text-fg leading-tight" style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)" }}>
            {title}
          </h1>
        </div>
      </div>
    </section>
  );

  return (
    <section style={{ paddingTop: TOP, paddingBottom: "var(--spacing-section)" }}>
      <div className="content-width">
        <p
          className="font-display font-normal leading-none select-none mb-6"
          style={{ fontSize: "clamp(3.5rem, 7vw, 6rem)", color: "color-mix(in srgb, var(--color-accent) 6%, transparent)", lineHeight: 0.88 }}
        >
          01
        </p>
        <p className="font-sans uppercase mb-4" style={{ fontSize: "9px", letterSpacing: "0.6em", color: "var(--color-accent)" }}>
          {label}
        </p>
        <h1 className="font-display font-normal italic text-fg leading-tight" style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)" }}>
          {title}
        </h1>
      </div>
    </section>
  );
}
