"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login } from "@/app/admin/actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#080808] px-4">
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-[#c8a96a] mb-3">Elite PSP</p>
          <h1 className="text-2xl font-light text-white">Admin</h1>
        </div>

        <form action={action} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-white/40 mb-1.5">Email</label>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full bg-white/5 border border-white/10 text-white/90 text-sm px-4 py-3 outline-none focus:border-accent/60 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-white/40 mb-1.5">Password</label>
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full bg-white/5 border border-white/10 text-white/90 text-sm px-4 py-3 outline-none focus:border-accent/60 transition-colors"
            />
          </div>

          {state?.error && (
            <p className="text-red-400 text-xs">{state.error}</p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full py-3 text-xs uppercase tracking-[0.25em] font-sans transition-opacity disabled:opacity-50"
            style={{ backgroundColor: "#c8a96a", color: "#080808" }}
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-white/30">
          <Link href="/admin/forgot-password" className="hover:text-white/60 transition-colors">
            Forgot password?
          </Link>
        </p>
      </div>
    </div>
  );
}
