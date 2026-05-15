import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseServiceClient } from "@/lib/supabase-server";

export default async function AdminDashboard() {
  const user = await requireAdmin();

  // Model users have their own dashboard at /studio
  if (user.role === "model") {
    redirect("/studio");
  }

  // Super-admin → list all models
  const supabase = createSupabaseServiceClient();
  const { data: models } = await supabase
    .from("models")
    .select("slug, name, city, theme, template, updated_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-light text-white">Models</h1>
        <Link
          href="/admin/new"
          className="px-4 py-2 text-xs uppercase tracking-[0.2em] font-sans"
          style={{ backgroundColor: "#c8a96a", color: "#080808" }}
        >
          + New model
        </Link>
      </div>

      {!models?.length ? (
        <p className="text-sm text-white/35">No models yet. Create the first one.</p>
      ) : (
        <div className="space-y-1">
          {models.map((m) => (
            <Link
              key={m.slug}
              href={`/admin/models/${m.slug}`}
              className="flex items-center justify-between px-4 py-4 border hover:border-white/20 transition-colors"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              <div>
                <p className="text-sm text-white/85">{m.name}</p>
                <p className="text-xs text-white/30 mt-0.5">{m.city || "No city set"}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/30">{m.template} / {m.theme}</p>
                <p className="text-xs text-white/20 mt-0.5">
                  {m.updated_at ? new Date(m.updated_at).toLocaleDateString() : ""}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
