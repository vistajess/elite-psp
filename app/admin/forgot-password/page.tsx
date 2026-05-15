"use client";

import { useActionState } from "react";
import Link from "next/link";
import { forgotPassword } from "@/app/admin/actions";

export default function ForgotPasswordPage() {
  const [state, action, pending] = useActionState(forgotPassword, null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#080808] px-4">
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-accent mb-3">Elite PSP</p>
          <h1 className="text-2xl font-light text-white">Reset password</h1>
        </div>

        {state?.success ? (
          <div className="text-center space-y-4">
            <p className="text-sm text-white/60">
              Check your email — we&apos;ve sent a reset link.
            </p>
            <Link href="/admin/login" className="text-xs text-accent hover:opacity-70 transition-opacity">
              Back to sign in
            </Link>
          </div>
        ) : (
          <form action={action} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-white/40 mb-1.5">Email</label>
              <input
                name="email"
                type="email"
                required
                className="w-full bg-white/5 border border-white/10 text-white/90 text-sm px-4 py-3 outline-none focus:border-accent/60 transition-colors"
              />
            </div>
            {state?.error && <p className="text-red-400 text-xs">{state.error}</p>}
            <button
              type="submit"
              disabled={pending}
              className="w-full py-3 text-xs uppercase tracking-[0.25em] font-sans transition-opacity disabled:opacity-50"
              style={{ backgroundColor: "#c8a96a", color: "#080808" }}
            >
              {pending ? "Sending…" : "Send reset link"}
            </button>
            <p className="text-center text-xs text-white/30">
              <Link href="/admin/login" className="hover:text-white/60 transition-colors">Back to sign in</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
