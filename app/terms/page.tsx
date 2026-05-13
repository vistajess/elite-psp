import { model } from "@/lib/model";

export const metadata = {
  title: `Terms of Service — ${model.name}`,
  robots: { index: false },
};

const CURRENT_YEAR = new Date().getFullYear();

export default function TermsPage() {
  return (
    <div className="pt-24 section-pad">
      <div className="content-width max-w-2xl">
        <p
          className="text-xs uppercase tracking-[0.25em] font-sans mb-6"
          style={{ color: "var(--color-accent)" }}
        >
          Legal
        </p>
        <h1 className="font-display text-4xl text-fg font-light mb-10">
          Terms of Service
        </h1>

        <div className="prose-dark space-y-8">
          <section>
            <h2 className="font-display text-xl text-fg font-normal mb-3">
              1. Nature of services
            </h2>
            <p className="text-muted leading-relaxed">
              {model.name} offers social companionship services including
              dinner companionship, event attendance, and travel companionship.
              All services are non-sexual in nature. Nothing offered, implied,
              or discussed constitutes or solicits sexual services of any kind.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-fg font-normal mb-3">
              2. Age requirement
            </h2>
            <p className="text-muted leading-relaxed">
              This website is intended for adults aged 18 and over. By
              accessing this site and engaging services, you confirm that you
              are at least 18 years of age. {model.name} is 18+ and ID-verified.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-fg font-normal mb-3">
              3. Booking and screening
            </h2>
            <p className="text-muted leading-relaxed">
              All bookings require ID verification before confirmation. A
              deposit is required to secure any booking. Same-day bookings are
              not accepted. By requesting a booking you agree to the screening
              process.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-fg font-normal mb-3">
              4. Cancellation
            </h2>
            <p className="text-muted leading-relaxed">
              Cancellations made more than 48 hours before a booking will have
              their deposit returned as credit toward a future booking.
              Cancellations within 48 hours of the scheduled booking forfeit
              the deposit. No-shows are charged the full rate.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-fg font-normal mb-3">
              5. Conduct
            </h2>
            <p className="text-muted leading-relaxed">
              Clients are expected to treat {model.name} with respect and
              courtesy at all times. Any behaviour that is disrespectful,
              unsafe, or attempts to negotiate services outside of those
              explicitly listed will result in immediate termination of the
              booking without refund.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-fg font-normal mb-3">
              6. Disclaimer
            </h2>
            <p className="text-muted leading-relaxed">
              The services described on this website are social companionship
              services only. Any representation or interpretation beyond this
              is the sole responsibility of the reader and is explicitly
              disclaimed.
            </p>
          </section>

          <p className="text-xs text-muted pt-4">
            Last updated: {CURRENT_YEAR}. © {CURRENT_YEAR} {model.name}. All
            rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
