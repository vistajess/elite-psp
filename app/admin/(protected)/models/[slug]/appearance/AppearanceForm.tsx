"use client";

import { useState } from "react";
import { saveAppearance } from "@/app/admin/actions";
import type { ModelConfig } from "@/lib/types";
import { Theme, Template } from "@/lib/types";
import { AdminSaveRow } from "../AdminField";
import { useFormAction } from "../useFormAction";

const THEME_LABELS: Record<string, string> = {
  champagne: "Champagne",
  petal:     "Petal",
  frost:     "Frost",
  ember:     "Ember",
  sage:      "Sage",
};

const TEMPLATE_LABELS: Record<string, string> = {
  editorial: "Editorial",
  minimal:   "Minimal",
  cinematic: "Cinematic",
  boudoir:   "Boudoir",
  couture:   "Couture",
  noir:      "Noir",
};

const selectClass =
  "w-full bg-white/5 border border-white/10 text-white/90 text-sm px-4 py-2.5 outline-none focus:border-accent/60 transition-colors";

const labelClass =
  "block text-xs uppercase tracking-[0.18em] text-white/40 mb-1.5";

export function AppearanceForm({ model }: { model: ModelConfig }) {
  const [state, action, pending] = useFormAction(saveAppearance);
  const [theme, setTheme]       = useState(model.theme);
  const [template, setTemplate] = useState(model.template);
  const [accentHex, setAccentHex] = useState(model.accentHex ?? "#c8a96a");

  return (
    <form action={action} className="space-y-5 max-w-lg">
      <input type="hidden" name="slug" value={model.slug} />

      <div>
        <label className={labelClass}>Theme</label>
        <select
          name="theme"
          value={theme}
          onChange={(e) => setTheme(e.target.value as typeof theme)}
          className={selectClass}
        >
          {Object.values(Theme).map((t) => (
            <option key={t} value={t} style={{ backgroundColor: "#1a1a1a" }}>
              {THEME_LABELS[t]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Template</label>
        <select
          name="template"
          value={template}
          onChange={(e) => setTemplate(e.target.value as typeof template)}
          className={selectClass}
        >
          {Object.values(Template).map((t) => (
            <option key={t} value={t} style={{ backgroundColor: "#1a1a1a" }}>
              {TEMPLATE_LABELS[t]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Accent colour</label>
        <div className="flex items-center gap-3">
          <input
            type="color"
            name="accent_hex"
            value={accentHex}
            onChange={(e) => setAccentHex(e.target.value)}
            className="h-10 w-16 cursor-pointer border border-white/10 bg-transparent p-0.5"
          />
          <span className="text-xs text-white/30">
            Leave as-is to use the theme default
          </span>
        </div>
      </div>

      <AdminSaveRow pending={pending} state={state} />
    </form>
  );
}
