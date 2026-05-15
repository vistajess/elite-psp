"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "./supabase-server";

export interface AdminUser {
  id: string;
  email: string;
  role: "super_admin" | "model";
  modelSlug: string | null;
}

export async function getAdminUser(): Promise<AdminUser | null> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;

  const appMeta = user.app_metadata as {
    role?: string;
    model_slug?: string;
  };

  const role = appMeta?.role;
  if (role !== "super_admin" && role !== "model") return null;

  return {
    id: user.id,
    email: user.email ?? "",
    role,
    modelSlug: appMeta?.model_slug ?? null,
  };
}

export async function requireAdmin(): Promise<AdminUser> {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");
  return user;
}

export async function requireSuperAdmin(): Promise<AdminUser> {
  const user = await requireAdmin();
  if (user.role !== "super_admin") redirect("/admin");
  return user;
}

export async function requireModelEdit(slug: string): Promise<AdminUser> {
  const user = await requireAdmin();
  if (user.role !== "super_admin" && user.modelSlug !== slug) {
    redirect("/admin");
  }
  return user;
}
