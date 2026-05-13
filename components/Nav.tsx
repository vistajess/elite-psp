"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Book" },
];

export function Nav({ name, city }: { name: string; city: string }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,11,12,0.92) 0%, rgba(11,11,12,0) 100%)",
        }}
      />
      <nav className="relative content-width flex items-center justify-between py-5">
        {/* Wordmark */}
        <Link
          href="/"
          className="group flex flex-col items-start leading-none select-none"
        >
          {/* Name — wide-tracked uppercase display serif */}
          <span
            className="font-display font-light text-fg group-hover:text-fg/70 transition-colors"
            style={{
              fontSize: "clamp(1.05rem, 1.5vw, 1.3rem)",
              letterSpacing: "0.42em",
              textTransform: "uppercase",
            }}
          >
            {name}
          </span>

          {/* Hairline + city */}
          <span className="flex items-center gap-2 mt-1.5">
            <span
              className="block h-px flex-none transition-all group-hover:w-6"
              style={{
                width: "18px",
                backgroundColor: "var(--color-accent)",
                opacity: 0.7,
              }}
            />
            <span
              className="font-sans uppercase"
              style={{
                fontSize: "7px",
                letterSpacing: "0.52em",
                color:
                  "color-mix(in srgb, var(--color-accent) 58%, transparent)",
              }}
            >
              {city}
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="text-xs uppercase tracking-[0.18em] font-sans transition-colors"
                  style={{
                    color: active ? "var(--color-accent)" : "var(--color-muted)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--color-fg)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = active
                      ? "var(--color-accent)"
                      : "var(--color-muted)")
                  }
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span
            className="block w-5 h-px transition-all"
            style={{
              backgroundColor: "var(--color-fg)",
              transform: menuOpen ? "rotate(45deg) translate(3px, 3px)" : "",
            }}
          />
          <span
            className="block w-5 h-px transition-all"
            style={{
              backgroundColor: "var(--color-fg)",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-5 h-px transition-all"
            style={{
              backgroundColor: "var(--color-fg)",
              transform: menuOpen ? "rotate(-45deg) translate(3px, -3px)" : "",
            }}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          className="md:hidden absolute top-full left-0 right-0 py-6 px-6"
          style={{ backgroundColor: "var(--color-canvas)" }}
        >
          <ul className="flex flex-col gap-5">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm uppercase tracking-[0.18em] font-sans"
                  style={{
                    color:
                      pathname === href
                        ? "var(--color-accent)"
                        : "var(--color-muted)",
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
