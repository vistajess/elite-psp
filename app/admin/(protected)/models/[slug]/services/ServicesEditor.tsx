"use client";

import { useState } from "react";
import { saveServices } from "@/app/admin/actions";
import type { ModelConfig, Service } from "@/lib/types";
import { AdminSaveRow } from "../AdminField";
import { useFormAction } from "../useFormAction";

const inputClass =
  "w-full bg-white/5 border border-white/10 text-white/90 text-sm px-3 py-2 outline-none focus:border-[#c8a96a]/60 transition-colors";

const labelClass = "block text-xs uppercase tracking-[0.18em] text-white/40 mb-1";

function ServiceRow({
  index,
  svc,
  onChange,
  onRemove,
}: {
  index: number;
  svc: Service;
  onChange: (i: number, patch: Partial<Service>) => void;
  onRemove: () => void;
}) {
  return (
    <div className="p-4 border border-white/10 space-y-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-white/40 uppercase tracking-widest">Service {index + 1}</span>
        <button
          type="button"
          onClick={onRemove}
          className="text-xs text-red-400/60 hover:text-red-400 transition-colors"
        >
          Remove
        </button>
      </div>
      <div>
        <label className={labelClass}>Title</label>
        <input
          name={`s_title_${index}`}
          value={svc.title}
          onChange={(e) => onChange(index, { title: e.target.value })}
          required
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Description</label>
        <textarea
          name={`s_desc_${index}`}
          value={svc.description ?? ""}
          onChange={(e) => onChange(index, { description: e.target.value || undefined })}
          rows={2}
          className={`${inputClass} resize-y`}
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className={labelClass}>From (price)</label>
          <input
            name={`s_from_${index}`}
            type="number"
            min={0}
            value={svc.from}
            onChange={(e) => onChange(index, { from: parseFloat(e.target.value) || 0 })}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Currency</label>
          <input
            name={`s_currency_${index}`}
            value={svc.currency}
            onChange={(e) => onChange(index, { currency: e.target.value })}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Unit</label>
          <input
            name={`s_unit_${index}`}
            value={svc.unit}
            onChange={(e) => onChange(index, { unit: e.target.value })}
            placeholder="e.g. hr, session"
            required
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}

export function ServicesEditor({ model }: { model: ModelConfig }) {
  const [state, action, pending] = useFormAction(saveServices);
  const [services, setServices] = useState<Service[]>(model.services);

  function updateService(i: number, patch: Partial<Service>) {
    setServices((prev) => prev.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));
  }

  function addService() {
    setServices((prev) => [
      ...prev,
      { title: "", description: "", from: 0, currency: "EUR", unit: "hr" },
    ]);
  }

  function removeService(i: number) {
    setServices((prev) => prev.filter((_, idx) => idx !== i));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const hidden = e.currentTarget.querySelector('input[name="services"]') as HTMLInputElement;
    hidden.value = JSON.stringify(services);
  }

  return (
    <form action={action} onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      <input type="hidden" name="slug" value={model.slug} />
      <input type="hidden" name="services" />

      {services.map((svc, i) => (
        <ServiceRow
          key={i}
          index={i}
          svc={svc}
          onChange={updateService}
          onRemove={() => removeService(i)}
        />
      ))}

      <button
        type="button"
        onClick={addService}
        className="text-xs text-accent border border-accent/30 px-4 py-2 hover:border-accent/60 transition-colors"
      >
        + Add service
      </button>

      <AdminSaveRow pending={pending} state={state} />
    </form>
  );
}
