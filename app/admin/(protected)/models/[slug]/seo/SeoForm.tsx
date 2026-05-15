"use client";

import { saveSeo } from "@/app/admin/actions";
import type { ModelConfig } from "@/lib/types";
import { AdminField, AdminSaveRow } from "../AdminField";
import { useFormAction } from "../useFormAction";

export function SeoForm({ model }: { model: ModelConfig }) {
  const [state, action, pending] = useFormAction(saveSeo);

  return (
    <form action={action} className="space-y-5 max-w-lg">
      <input type="hidden" name="slug" value={model.slug} />
      <AdminField
        label="Page title"
        name="seo_title"
        defaultValue={model.seo.title}
        required
      />
      <AdminField
        label="Meta description"
        name="seo_description"
        defaultValue={model.seo.description}
        required
        textarea
        rows={3}
      />
      <p className="text-xs text-white/30">
        The meta description appears in search engine results. Keep it under 160 characters.
      </p>
      <AdminSaveRow pending={pending} state={state} />
    </form>
  );
}
