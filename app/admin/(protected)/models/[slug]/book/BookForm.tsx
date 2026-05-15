"use client";

import { saveContact } from "@/app/admin/actions";
import type { ModelConfig } from "@/lib/types";
import { AdminField, AdminSaveRow } from "../AdminField";
import { useFormAction } from "../useFormAction";

export function BookForm({ model }: { model: ModelConfig }) {
  const [state, action, pending] = useFormAction(saveContact);

  return (
    <form action={action} className="space-y-5 max-w-lg">
      <input type="hidden" name="slug" value={model.slug} />
      <AdminField
        label="WhatsApp number"
        name="whatsapp"
        defaultValue={model.contact.whatsapp ?? ""}
        type="tel"
      />
      <AdminField
        label="Telegram handle"
        name="telegram"
        defaultValue={model.contact.telegram ?? ""}
      />
      <p className="text-xs text-white/30">
        Leave a field blank to hide that contact option from your booking page.
      </p>
      <AdminSaveRow pending={pending} state={state} />
    </form>
  );
}
