"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";

type ActionState = { success?: boolean; error?: string } | null;
type ServerAction = (_: ActionState, formData: FormData) => Promise<ActionState>;

// Wraps useActionState and calls router.refresh() on success so the studio
// page re-renders with fresh server data and the public site cache is reflected.
export function useFormAction(action: ServerAction) {
  const router = useRouter();
  const [state, dispatch, pending] = useActionState(action, null);

  useEffect(() => {
    if (state?.success) router.refresh();
  }, [state, router]);

  return [state, dispatch, pending] as const;
}
