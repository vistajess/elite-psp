import { model } from "@/lib/model";

export const metadata = {
  title: `Privacy Policy — ${model.name}`,
  robots: { index: false },
};

const CURRENT_YEAR = new Date().getFullYear();

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>

        <div className="prose-dark space-y-8">
          <section>
            <h2 className="font-display text-xl text-fg font-normal mb-3">
              1. What information is collected
            </h2>
            <p className="text-muted leading-relaxed">
              This website does not use cookies, analytics trackers, or
              third-party data collection tools. The only information collected
              is what you voluntarily provide when contacting {model.name}
              directly via WhatsApp or Telegram.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-fg font-normal mb-3">
              2. How information is used
            </h2>
            <p className="text-muted leading-relaxed">
              Personal information provided for booking and screening purposes
              is used solely to verify identity and manage the booking. It is
              not shared with third parties, stored in databases, or used for
              any purpose beyond the specific booking interaction.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-fg font-normal mb-3">
              3. Age verification
            </h2>
            <p className="text-muted leading-relaxed">
              This site stores a single item in your browser&apos;s
              localStorage (&ldquo;ageVerified&rdquo;) to remember that you
              have confirmed you are 18 or older. This does not leave your
              device and is not transmitted anywhere.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-fg font-normal mb-3">
              4. Discretion
            </h2>
            <p className="text-muted leading-relaxed">
              All client correspondence and personal details are treated with
              strict confidentiality. Client identities are never discussed,
              shared, or disclosed under any circumstances.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-fg font-normal mb-3">
              5. Your rights
            </h2>
            <p className="text-muted leading-relaxed">
              You may request deletion of any personal information provided
              during a booking process at any time by contacting {model.name}
              directly. Since no information is stored in external databases,
              deletion consists of removing it from direct messaging history.
            </p>
          </section>

          <p className="text-xs text-muted pt-4">
            Last updated: {CURRENT_YEAR}. © {CURRENT_YEAR} {model.name}.
          </p>
        </div>
      </div>
    </div>
  );
}
