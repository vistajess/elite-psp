import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { logout } from "@/app/admin/actions";

const NAV = [
  { href: "",             label: "Overview" },
  { href: "/identity",    label: "Identity" },
  { href: "/about",       label: "About / Bio" },
  { href: "/appearance",  label: "Appearance" },
  { href: "/services",    label: "Services" },
  { href: "/gallery",     label: "Gallery" },
  { href: "/book",        label: "Book page" },
  { href: "/faq",         label: "FAQ" },
  { href: "/testimonials",label: "Testimonials" },
  { href: "/seo",         label: "SEO" },
];

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  const modelSlug = user.role === "super_admin" ? null : user.modelSlug;

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white/85">
      {/* Sidebar */}
      <aside
        className="w-60 shrink-0 flex flex-col border-r"
        style={{ borderColor: "rgba(255,255,255,0.07)" }}
      >
        {/* Brand */}
        <div className="px-6 py-6 border-b" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
          <p className="text-[10px] uppercase tracking-[0.45em] text-[#c8a96a]">Elite PSP</p>
          <p className="text-xs text-white/35 mt-0.5 truncate">{user.email}</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {user.role === "super_admin" ? (
            <>
              <SidebarLink href="/admin" exact label="All models" />
              <SidebarLink href="/admin/new" label="+ New model" />
              {modelSlug && (
                <>
                  <div className="px-6 pt-5 pb-2">
                    <p className="text-[9px] uppercase tracking-[0.3em] text-white/25">Editing</p>
                  </div>
                  {NAV.map(({ href, label }) => (
                    <SidebarLink key={href} href={`/admin/models/${modelSlug}${href}`} label={label} />
                  ))}
                </>
              )}
            </>
          ) : modelSlug ? (
            <>
              <div className="px-6 pt-2 pb-3">
                <p className="text-[9px] uppercase tracking-[0.3em] text-white/25">{modelSlug}</p>
              </div>
              {NAV.map(({ href, label }) => (
                <SidebarLink key={href} href={`/admin/models/${modelSlug}${href}`} label={label} />
              ))}
            </>
          ) : null}
        </nav>

        {/* Footer */}
        <div className="px-4 py-4 border-t space-y-1" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
          <SidebarLink href="/admin/change-password" label="Change password" small />
          <form action={logout}>
            <button className="w-full text-left px-2 py-1.5 text-xs text-white/35 hover:text-white/70 transition-colors">
              Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-3xl mx-auto px-8 py-10">
          {children}
        </div>
      </main>
    </div>
  );
}

function SidebarLink({
  href,
  label,
  exact = false,
  small = false,
}: {
  href: string;
  label: string;
  exact?: boolean;
  small?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`block px-6 py-2 transition-colors hover:text-white ${small ? "text-xs text-white/35" : "text-sm text-white/60 hover:text-white"}`}
    >
      {label}
    </Link>
  );
}
