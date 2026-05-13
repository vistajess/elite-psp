import Link from "next/link";
import type { ModelConfig } from "@/lib/types";

export function Footer({ model }: { model: ModelConfig }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto">
      <hr className="accent-rule" />
      <div className="content-width py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Trust badge */}
          <p
            className="text-xs uppercase tracking-[0.2em] font-sans"
            style={{ color: "var(--color-accent)" }}
          >
            18+ · ID-verified · By appointment only
          </p>

          {/* Legal links */}
          <nav className="flex items-center gap-5">
            <Link
              href="/faq"
              className="text-xs text-muted hover:text-fg transition-colors uppercase tracking-[0.12em]"
            >
              FAQ
            </Link>
            <Link
              href="/terms"
              className="text-xs text-muted hover:text-fg transition-colors uppercase tracking-[0.12em]"
            >
              Terms
            </Link>
            <Link
              href="/privacy"
              className="text-xs text-muted hover:text-fg transition-colors uppercase tracking-[0.12em]"
            >
              Privacy
            </Link>
          </nav>

          {/* Copyright */}
          <p className="text-xs text-muted font-sans">
            © {year} {model.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
