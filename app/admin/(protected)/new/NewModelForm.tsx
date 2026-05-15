"use client";

import { useActionState } from "react";
import { createModel } from "@/app/admin/actions";
import { AdminField, AdminSaveRow } from "../models/[slug]/AdminField";

export function NewModelForm() {
  const [state, action, pending] = useActionState(createModel, null);

  return (
    <form action={action} className="space-y-5">
      <AdminField
        label="Slug (URL identifier)"
        name="slug"
        required
      />
      <p className="text-xs text-white/30 -mt-3">
        Lowercase letters, numbers, and hyphens only. This becomes the subdomain and cannot be changed later.
      </p>
      <AdminField
        label="Display name"
        name="name"
        required
      />
      <AdminField
        label="Model email"
        name="email"
        type="email"
        required
      />
      <p className="text-xs text-white/30 -mt-3">
        An account will be created and a password-reset email will be sent to this address.
      </p>
      <AdminSaveRow pending={pending} state={state} />
    </form>
  );
}
