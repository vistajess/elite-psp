"use client";

import { saveIdentity } from "@/app/admin/actions";
import type { ModelConfig } from "@/lib/types";
import { AdminField, AdminSaveRow } from "../AdminField";
import { useFormAction } from "../useFormAction";

export function IdentityForm({ model }: { model: ModelConfig }) {
  const [state, action, pending] = useFormAction(saveIdentity);

  return (
    <form action={action} className="space-y-5 max-w-lg">
      <input type="hidden" name="slug" value={model.slug} />
      <AdminField label="Name"        name="name"        defaultValue={model.name}        required />
      <AdminField label="Age"         name="age"         defaultValue={String(model.age)} required type="number" min={18} />
      <AdminField label="City"        name="city"        defaultValue={model.city}        required />
      <AdminField label="Tagline"     name="tagline"     defaultValue={model.tagline}     required />
      <AdminField label="Availability" name="availability" defaultValue={model.availability} required />
      <AdminField
        label="Languages (comma-separated)"
        name="languages"
        defaultValue={model.languages.join(", ")}
        required
      />
      <AdminSaveRow pending={pending} state={state} />
    </form>
  );
}
