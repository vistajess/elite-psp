import { model } from "@/lib/model";
import { CTAButtons } from "@/components/CTAButtons";
import Link from "next/link";

export const metadata = {
  title: `Book ${model.name}`,
};

export default function ContactPage() {
  return (
    <div className="pt-24">
      {/* Page header */}
      <div className="section-pad pb-0">
        <div className="content-width">
          <p
            className="text-xs uppercase tracking-[0.25em] font-sans mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Get in touch
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-fg font-light">
            Book {model.name}
          </h1>
        </div>
      </div>

      {/* Contact section */}
      <section className="section-pad">
        <div className="content-width max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Left: instructions */}
            <div>
              <h2 className="font-display text-2xl text-fg font-normal mb-4">
                How to reach me
              </h2>
              <p className="text-muted leading-relaxed mb-6">
                Reach out via WhatsApp or Telegram with your preferred date,
                time, and a brief description of what you have in mind. I
                respond to genuine inquiries within 24 hours.
              </p>
              <p className="text-muted leading-relaxed mb-8">
                All bookings require a brief screening process before
                confirmation. This is a firm standard I apply to everyone
                — it ensures a safe and comfortable experience for both of us.
              </p>
              <CTAButtons contact={model.contact} size="md" />
            </div>

            {/* Right: what to include */}
            <div
              className="p-8"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <h3
                className="text-xs uppercase tracking-[0.2em] font-sans mb-5"
                style={{ color: "var(--color-accent)" }}
              >
                What to include in your first message
              </h3>
              <ul className="space-y-3">
                {[
                  "Your preferred date and time",
                  "The type of booking you have in mind",
                  "Your location or preferred venue",
                  "Any questions about services or rates",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-muted">
                    <span style={{ color: "var(--color-accent)" }}>—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div
                className="mt-6 pt-6"
                style={{
                  borderTop:
                    "1px solid color-mix(in srgb, var(--color-accent) 15%, transparent)",
                }}
              >
                <p className="text-xs text-muted leading-relaxed">
                  I do not accept same-day or last-minute bookings.
                  Please plan ahead — 48–72 hours minimum notice is appreciated.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discretion note */}
      <section
        className="section-pad border-t"
        style={{
          borderColor:
            "color-mix(in srgb, var(--color-accent) 12%, transparent)",
        }}
      >
        <div className="content-width max-w-2xl">
          <p
            className="text-xs uppercase tracking-[0.2em] font-sans mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Discretion
          </p>
          <p className="text-muted leading-relaxed">
            I treat all correspondence with complete discretion and expect the
            same in return. Your details are never shared. See my{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-fg transition-colors">
              privacy policy
            </Link>{" "}
            for more information.
          </p>
        </div>
      </section>
    </div>
  );
}
