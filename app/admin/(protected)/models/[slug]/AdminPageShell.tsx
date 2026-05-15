import Link from "next/link";

export function AdminPageShell({
  title,
  slug,
  children,
}: {
  title: string;
  slug: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-8">
        <Link
          href={`/admin/models/${slug}`}
          className="text-xs text-white/30 hover:text-white/60 transition-colors"
        >
          ← Overview
        </Link>
        <span className="text-white/20 text-xs">/</span>
        <h1 className="text-xl font-light text-white">{title}</h1>
      </div>
      {children}
    </div>
  );
}
