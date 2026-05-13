import fs from "fs";
import path from "path";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import { model } from "@/lib/model";
import { getMDXComponents } from "@/components/mdx-components";
import { CTAButtons } from "@/components/CTAButtons";

export const metadata = {
  title: `About ${model.name}`,
};

export default function AboutPage() {
  const bioPath = path.join(process.cwd(), "content", model.slug, "bio.mdx");
  const bioSource = fs.readFileSync(bioPath, "utf-8");

  return (
    <div className="pt-24">
      {/* Page header */}
      <div className="section-pad pb-0">
        <div className="content-width">
          <p
            className="text-xs uppercase tracking-[0.25em] font-sans mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            About me
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-fg font-light">
            {model.name}
          </h1>
        </div>
      </div>

      {/* Bio + photo */}
      <section className="section-pad">
        <div className="content-width">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            {/* Photo */}
            {model.gallery[0] && (
              <div className="relative aspect-3/4 md:aspect-auto md:h-[600px] overflow-hidden">
                <Image
                  src={model.gallery[0].src}
                  alt={model.gallery[0].alt || model.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            )}

            {/* Bio text */}
            <div className="flex flex-col justify-center">
              <div className="prose-dark">
                <MDXRemote source={bioSource} components={getMDXComponents()} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details strip */}
      <section
        className="section-pad border-t"
        style={{
          borderColor:
            "color-mix(in srgb, var(--color-accent) 12%, transparent)",
        }}
      >
        <div className="content-width">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p
                className="text-xs uppercase tracking-[0.2em] font-sans mb-2"
                style={{ color: "var(--color-accent)" }}
              >
                Based in
              </p>
              <p className="text-fg font-display text-lg">{model.city}</p>
            </div>
            <div>
              <p
                className="text-xs uppercase tracking-[0.2em] font-sans mb-2"
                style={{ color: "var(--color-accent)" }}
              >
                Age
              </p>
              <p className="text-fg font-display text-lg">{model.age}</p>
            </div>
            <div>
              <p
                className="text-xs uppercase tracking-[0.2em] font-sans mb-2"
                style={{ color: "var(--color-accent)" }}
              >
                Languages
              </p>
              <p className="text-fg font-display text-lg">
                {model.languages.join(", ")}
              </p>
            </div>
            <div>
              <p
                className="text-xs uppercase tracking-[0.2em] font-sans mb-2"
                style={{ color: "var(--color-accent)" }}
              >
                Available
              </p>
              <p className="text-fg font-display text-lg">
                {model.availability}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad text-center">
        <div className="content-width max-w-lg mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-fg font-light mb-4">
            Interested?
          </h2>
          <p className="text-muted mb-8 leading-relaxed">
            Reach out to check availability. I respond to genuine inquiries
            within 24 hours.
          </p>
          <div className="flex justify-center">
            <CTAButtons contact={model.contact} />
          </div>
        </div>
      </section>
    </div>
  );
}
