import type { ModelConfig } from "@/lib/types";

function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ServicesList({ model }: { model: ModelConfig }) {
  return (
    <div>
      {/* Services */}
      <div className="divide-y" style={{ borderColor: "color-mix(in srgb, var(--color-accent) 12%, transparent)" }}>
        {model.services.map((service, i) => (
          <div key={i} className="py-7 flex flex-col md:flex-row md:items-start md:justify-between gap-3">
            <div className="flex-1">
              <h3 className="font-display text-2xl text-fg font-normal tracking-wide mb-1">
                {service.title}
              </h3>
              {service.description && (
                <p className="text-muted text-sm leading-relaxed max-w-lg">
                  {service.description}
                </p>
              )}
            </div>
            <div className="md:text-right shrink-0">
              <p
                className="font-display text-xl font-light"
                style={{ color: "var(--color-accent)" }}
              >
                from {formatPrice(service.from, service.currency)}
              </p>
              <p className="text-muted text-xs uppercase tracking-[0.12em] mt-0.5">
                per {service.unit}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* What I don't offer */}
      {model.notOffered.length > 0 && (
        <div
          className="mt-12 p-7 border"
          style={{
            borderColor: "color-mix(in srgb, var(--color-accent) 15%, transparent)",
            backgroundColor: "var(--color-surface)",
          }}
        >
          <h3
            className="text-xs uppercase tracking-[0.2em] font-sans mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            What I don&apos;t offer
          </h3>
          <ul className="space-y-2">
            {model.notOffered.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted">
                <span className="mt-0.5 text-muted/50">×</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
