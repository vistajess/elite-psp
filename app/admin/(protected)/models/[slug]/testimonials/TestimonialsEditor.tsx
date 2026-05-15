"use client";

import { useState } from "react";
import { saveTestimonials } from "@/app/admin/actions";
import type { ModelConfig, Testimonial } from "@/lib/types";
import { AdminSaveRow } from "../AdminField";
import { useFormAction } from "../useFormAction";

const inputClass =
  "w-full bg-white/5 border border-white/10 text-white/90 text-sm px-3 py-2 outline-none focus:border-accent/60 transition-colors";

const labelClass = "block text-xs uppercase tracking-[0.18em] text-white/40 mb-1";

function TestimonialRow({
  index,
  item,
  onChange,
  onRemove,
}: {
  index: number;
  item: Testimonial;
  onChange: (i: number, patch: Partial<Testimonial>) => void;
  onRemove: () => void;
}) {
  return (
    <div className="p-4 border border-white/10 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-white/40 uppercase tracking-widest">Review {index + 1}</span>
        <button
          type="button"
          onClick={onRemove}
          className="text-xs text-red-400/60 hover:text-red-400 transition-colors"
        >
          Remove
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>First name</label>
          <input
            name={`t_firstName_${index}`}
            value={item.firstName}
            onChange={(e) => onChange(index, { firstName: e.target.value })}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>City</label>
          <input
            name={`t_city_${index}`}
            value={item.city}
            onChange={(e) => onChange(index, { city: e.target.value })}
            required
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label className={labelClass}>Quote</label>
        <textarea
          name={`t_quote_${index}`}
          value={item.quote}
          onChange={(e) => onChange(index, { quote: e.target.value })}
          required
          rows={3}
          className={`${inputClass} resize-y`}
        />
      </div>
    </div>
  );
}

export function TestimonialsEditor({ model }: { model: ModelConfig }) {
  const [state, action, pending] = useFormAction(saveTestimonials);
  const [items, setItems] = useState<Testimonial[]>(model.testimonials ?? []);

  function updateItem(i: number, patch: Partial<Testimonial>) {
    setItems((prev) => prev.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));
  }

  function addItem() {
    setItems((prev) => [...prev, { firstName: "", city: "", quote: "" }]);
  }

  function removeItem(i: number) {
    setItems((prev) => prev.filter((_, idx) => idx !== i));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const hidden = e.currentTarget.querySelector('input[name="testimonials"]') as HTMLInputElement;
    hidden.value = JSON.stringify(items);
  }

  return (
    <form action={action} onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      <input type="hidden" name="slug" value={model.slug} />
      <input type="hidden" name="testimonials" />

      {items.length === 0 && (
        <p className="text-sm text-white/30 py-2">No testimonials yet. Add one below.</p>
      )}

      {items.map((item, i) => (
        <TestimonialRow
          key={i}
          index={i}
          item={item}
          onChange={updateItem}
          onRemove={() => removeItem(i)}
        />
      ))}

      <button
        type="button"
        onClick={addItem}
        className="text-xs text-accent border border-accent/30 px-4 py-2 hover:border-accent/60 transition-colors"
      >
        + Add testimonial
      </button>

      <AdminSaveRow pending={pending} state={state} />
    </form>
  );
}
