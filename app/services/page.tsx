import { model } from "@/lib/model";
import { ServicesList } from "@/components/ServicesList";
import { CTAButtons } from "@/components/CTAButtons";

export const metadata = {
  title: `Services & Rates — ${model.name}`,
};

export default function ServicesPage() {
  return (
    <div className="pt-24">
      {/* Page header */}
      <div className="section-pad pb-0">
        <div className="content-width">
          <p
            className="text-xs uppercase tracking-[0.25em] font-sans mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Services & rates
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-fg font-light mb-4">
            What I offer
          </h1>
          <p className="text-muted max-w-xl leading-relaxed">
            All services listed below are social companionship. Every booking
            requires a brief screening and a deposit to confirm.
          </p>
        </div>
      </div>

      {/* Services list */}
      <section className="section-pad">
        <div className="content-width max-w-3xl">
          <ServicesList model={model} />
        </div>
      </section>

      {/* How booking works */}
      <section
        className="section-pad border-t"
        style={{
          borderColor:
            "color-mix(in srgb, var(--color-accent) 12%, transparent)",
        }}
      >
        <div className="content-width max-w-3xl">
          <p
            className="text-xs uppercase tracking-[0.25em] font-sans mb-8"
            style={{ color: "var(--color-accent)" }}
          >
            How it works
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Reach out",
                text: "Send a message via WhatsApp or Telegram with your date, time, and what you have in mind.",
              },
              {
                step: "02",
                title: "Screening",
                text: "A brief screening is required for all bookings. This is standard and applies to everyone equally.",
              },
              {
                step: "03",
                title: "Confirm",
                text: "Once screening is complete, a deposit secures your booking. I'll confirm details and look forward to meeting you.",
              },
            ].map(({ step, title, text }) => (
              <div key={step}>
                <p
                  className="font-display text-4xl font-light mb-3"
                  style={{ color: "var(--color-accent)", opacity: 0.4 }}
                >
                  {step}
                </p>
                <h3 className="font-display text-xl text-fg mb-2">{title}</h3>
                <p className="text-muted text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad text-center">
        <div className="content-width max-w-lg mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-fg font-light mb-8">
            Have questions? Just ask.
          </h2>
          <div className="flex justify-center">
            <CTAButtons contact={model.contact} />
          </div>
        </div>
      </section>
    </div>
  );
}
