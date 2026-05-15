import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { logout } from "@/app/admin/actions";
import { publicUrlFor } from "@/lib/public-url";

const NAV = [
  { href: "",              label: "Overview" },
  { href: "/identity",     label: "Identity" },
  { href: "/about",        label: "About / Bio" },
  { href: "/appearance",   label: "Appearance" },
  { href: "/services",     label: "Services" },
  { href: "/gallery",      label: "Gallery" },
  { href: "/book",         label: "Book page" },
  { href: "/faq",          label: "FAQ" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/seo",          label: "SEO" },
];

export default async function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  // Studio is for model users only — super-admin uses /admin
  if (user.role === "super_admin") redirect("/admin");

  const slug = user.modelSlug;
  if (!slug) redirect("/admin/login");

  const publicUrl = publicUrlFor(slug);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white/85">
      {/* Sidebar */}
      <aside
        className="w-60 shrink-0 flex flex-col border-r"
        style={{ borderColor: "rgba(255,255,255,0.07)" }}
      >
        {/* Brand */}
        <div className="px-6 py-6 border-b" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
          <p className="text-[10px] uppercase tracking-[0.45em] text-[#c8a96a]">My Dashboard</p>
          <p className="text-xs text-white/35 mt-0.5 truncate">{user.email}</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <div className="px-6 pt-2 pb-3">
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/25">{slug}</p>
          </div>
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={`/studio${href}`}
              className="block px-6 py-2 text-sm text-white/60 hover:text-white transition-colors"
            >
              {label}
            </Link>
          ))}
          <div className="mt-4 px-6">
            <a
              href={publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2 text-sm text-[#c8a96a]/70 hover:text-[#c8a96a] transition-colors"
            >
              View my site ↗
            </a>
          </div>
        </nav>

        {/* Footer */}
        <div
          className="px-4 py-4 border-t space-y-1"
          style={{ borderColor: "rgba(255,255,255,0.07)" }}
        >
          <Link
            href="/admin/change-password"
            className="block px-2 py-1.5 text-xs text-white/35 hover:text-white/70 transition-colors"
          >
            Change password
          </Link>
          <form action={logout}>
            <button className="w-full text-left px-2 py-1.5 text-xs text-white/35 hover:text-white/70 transition-colors">
              Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-3xl mx-auto px-8 py-10">{children}</div>
      </main>
    </div>
  );
}
