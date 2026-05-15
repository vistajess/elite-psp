"use client";

import { useState } from "react";
import { saveFaq } from "@/app/admin/actions";
import type { ModelConfig, FAQItem } from "@/lib/types";
import { AdminSaveRow } from "../AdminField";
import { useFormAction } from "../useFormAction";

const inputClass =
  "w-full bg-white/5 border border-white/10 text-white/90 text-sm px-3 py-2 outline-none focus:border-accent/60 transition-colors";

const labelClass = "block text-xs uppercase tracking-[0.18em] text-white/40 mb-1";

function FaqRow({
  index,
  item,
  onChange,
  onRemove,
}: {
  index: number;
  item: FAQItem;
  onChange: (i: number, patch: Partial<FAQItem>) => void;
  onRemove: () => void;
}) {
  return (
    <div className="p-4 border border-white/10 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-white/40 uppercase tracking-widest">Item {index + 1}</span>
        <button
          type="button"
          onClick={onRemove}
          className="text-xs text-red-400/60 hover:text-red-400 transition-colors"
        >
          Remove
        </button>
      </div>
      <div>
        <label className={labelClass}>Question</label>
        <input
          name={`faq_q_${index}`}
          value={item.q}
          onChange={(e) => onChange(index, { q: e.target.value })}
          required
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Answer</label>
        <textarea
          name={`faq_a_${index}`}
          value={item.a}
          onChange={(e) => onChange(index, { a: e.target.value })}
          required
          rows={3}
          className={`${inputClass} resize-y`}
        />
      </div>
    </div>
  );
}

export function FaqEditor({ model }: { model: ModelConfig }) {
  const [state, action, pending] = useFormAction(saveFaq);
  const [items, setItems] = useState<FAQItem[]>(model.faq);

  function updateItem(i: number, patch: Partial<FAQItem>) {
    setItems((prev) => prev.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));
  }

  function addItem() {
    setItems((prev) => [...prev, { q: "", a: "" }]);
  }

  function removeItem(i: number) {
    setItems((prev) => prev.filter((_, idx) => idx !== i));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const hidden = e.currentTarget.querySelector('input[name="faq"]') as HTMLInputElement;
    hidden.value = JSON.stringify(items);
  }

  return (
    <form action={action} onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      <input type="hidden" name="slug" value={model.slug} />
      <input type="hidden" name="faq" />

      {items.map((item, i) => (
        <FaqRow key={i} index={i} item={item} onChange={updateItem} onRemove={() => removeItem(i)} />
      ))}

      <button
        type="button"
        onClick={addItem}
        className="text-xs text-accent border border-accent/30 px-4 py-2 hover:border-accent/60 transition-colors"
      >
        + Add question
      </button>

      <AdminSaveRow pending={pending} state={state} />
    </form>
  );
}
