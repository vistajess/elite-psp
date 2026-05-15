"use client";

import { lintCopy } from "@/lib/check-copy";
import { useState } from "react";

export function AdminField({
  label,
  name,
  defaultValue = "",
  required,
  type = "text",
  min,
  textarea,
  rows = 3,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  type?: string;
  min?: number;
  textarea?: boolean;
  rows?: number;
}) {
  const [value, setValue] = useState(defaultValue);
  const [warnings, setWarnings] = useState<string[]>(() =>
    defaultValue ? lintCopy(defaultValue).map((w) => w.reason) : []
  );

  function handleChange(v: string) {
    setValue(v);
    setWarnings(lintCopy(v).map((w) => w.reason));
  }

  const sharedClass =
    "w-full bg-white/5 border border-white/10 text-white/90 text-sm px-4 py-2.5 outline-none focus:border-accent/60 transition-colors";

  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.18em] text-white/40 mb-1.5">
        {label}
      </label>
      {textarea ? (
        <textarea
          name={name}
          value={value}
          required={required}
          rows={rows}
          onChange={(e) => handleChange(e.target.value)}
          className={`${sharedClass} resize-y`}
        />
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          required={required}
          min={min}
          onChange={(e) => handleChange(e.target.value)}
          className={sharedClass}
        />
      )}
      {warnings.length > 0 && (
        <div className="mt-1 space-y-0.5">
          {warnings.map((w, i) => (
            <p key={i} className="text-xs text-amber-400/80">⚠ {w}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export function AdminSaveRow({
  pending,
  state,
}: {
  pending: boolean;
  state: { error?: string; success?: boolean } | null;
}) {
  return (
    <div className="flex items-center gap-4 pt-2">
      <button
        type="submit"
        disabled={pending}
        className="px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-sans transition-opacity disabled:opacity-50"
        style={{ backgroundColor: "#c8a96a", color: "#080808" }}
      >
        {pending ? "Saving…" : "Save"}
      </button>
      {state?.success && <span className="text-xs text-emerald-400">Saved ✓</span>}
      {state?.error  && <span className="text-xs text-red-400">{state.error}</span>}
    </div>
  );
}
