"use client";

import { useActionState } from "react";
import { changePassword } from "@/app/admin/actions";

export default function ChangePasswordPage() {
  const [state, action, pending] = useActionState(changePassword, null);

  return (
    <div className="max-w-sm">
      <h1 className="text-xl font-light text-white mb-8">Change password</h1>

      {state?.success ? (
        <p className="text-sm text-emerald-400">Password updated.</p>
      ) : (
        <form action={action} className="space-y-4">
          {[
            { name: "current",     label: "Current password",  auto: "current-password" },
            { name: "newPassword", label: "New password",      auto: "new-password", min: 8 },
          ].map(({ name, label, auto, min }) => (
            <div key={name}>
              <label className="block text-xs uppercase tracking-[0.18em] text-white/40 mb-1.5">{label}</label>
              <input
                name={name}
                type="password"
                required
                minLength={min}
                autoComplete={auto}
                className="w-full bg-white/5 border border-white/10 text-white/90 text-sm px-4 py-3 outline-none focus:border-accent/60 transition-colors"
              />
            </div>
          ))}
          {state?.error && <p className="text-red-400 text-xs">{state.error}</p>}
          <button
            type="submit"
            disabled={pending}
            className="px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-sans transition-opacity disabled:opacity-50"
            style={{ backgroundColor: "#c8a96a", color: "#080808" }}
          >
            {pending ? "Saving…" : "Update password"}
          </button>
        </form>
      )}
    </div>
  );
}
