"use client";

import { useState } from "react";
import type { FAQItem } from "@/lib/types";

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <dl className="divide-y" style={{ borderColor: "color-mix(in srgb, var(--color-accent) 12%, transparent)" }}>
      {items.map((item, i) => (
        <div key={i}>
          <dt>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full text-left py-6 flex items-start justify-between gap-4"
              aria-expanded={open === i}
            >
              <span className="font-display text-xl font-normal tracking-wide text-fg">
                {item.q}
              </span>
              <span
                className="shrink-0 text-xl mt-0.5 transition-transform duration-200"
                style={{
                  color: "var(--color-accent)",
                  transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                }}
              >
                +
              </span>
            </button>
          </dt>
          {open === i && (
            <dd className="pb-6 text-muted leading-relaxed text-sm pr-8">
              {item.a}
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}
