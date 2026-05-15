"use server";

import { redirect } from "next/navigation";
import { revalidateTag } from "next/cache";
import { createSupabaseServerClient, createSupabaseServiceClient } from "@/lib/supabase-server";
import { requireAdmin, requireSuperAdmin, requireModelEdit } from "@/lib/auth";
import type { ModelConfig } from "@/lib/types";

// ── Auth ──────────────────────────────────────────────────────

export async function login(_: unknown, formData: FormData) {
  const email    = formData.get("email")    as string;
  const password = formData.get("password") as string;
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };
  redirect("/admin");
}

export async function logout() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function forgotPassword(_: unknown, formData: FormData) {
  const email    = formData.get("email") as string;
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SUPABASE_URL?.replace("supabase.co", "vercel.app") ?? ""}/admin/reset-password`,
  });
  if (error) return { error: error.message };
  return { success: true };
}

export async function resetPassword(_: unknown, formData: FormData) {
  const password = formData.get("password") as string;
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: error.message };
  redirect("/admin");
}

export async function changePassword(_: unknown, formData: FormData) {
  const current     = formData.get("current")     as string;
  const newPassword = formData.get("newPassword") as string;
  const supabase    = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email) return { error: "Not authenticated." };
  // Re-authenticate then update
  const { error: signInErr } = await supabase.auth.signInWithPassword({
    email: user.email, password: current,
  });
  if (signInErr) return { error: "Current password is incorrect." };
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) return { error: error.message };
  return { success: true };
}

// ── Model mutations ───────────────────────────────────────────

async function updateModelField(slug: string, patch: Record<string, unknown>) {
  await requireModelEdit(slug);
  const supabase = createSupabaseServiceClient();
  const { error } = await supabase.from("models").update(patch).eq("slug", slug);
  if (error) return { error: error.message };
  revalidateTag(`model:${slug}`, {});
  return { success: true };
}

export async function saveIdentity(_: unknown, formData: FormData) {
  const slug = formData.get("slug") as string;
  return updateModelField(slug, {
    name:         formData.get("name"),
    age:          parseInt(formData.get("age") as string, 10),
    city:         formData.get("city"),
    tagline:      formData.get("tagline"),
    availability: formData.get("availability"),
    languages:    (formData.get("languages") as string).split(",").map((s) => s.trim()).filter(Boolean),
  });
}

export async function saveAppearance(_: unknown, formData: FormData) {
  const slug = formData.get("slug") as string;
  return updateModelField(slug, {
    theme:      formData.get("theme"),
    template:   formData.get("template"),
    accent_hex: formData.get("accent_hex") || null,
  });
}

export async function saveContact(_: unknown, formData: FormData) {
  const slug = formData.get("slug") as string;
  return updateModelField(slug, {
    contact: {
      whatsapp: formData.get("whatsapp") || undefined,
      telegram: formData.get("telegram") || undefined,
    },
  });
}

export async function saveServices(_: unknown, formData: FormData) {
  const slug    = formData.get("slug") as string;
  const raw     = formData.get("services") as string;
  const services = JSON.parse(raw);
  return updateModelField(slug, { services });
}

export async function saveFaq(_: unknown, formData: FormData) {
  const slug = formData.get("slug") as string;
  const raw  = formData.get("faq") as string;
  return updateModelField(slug, { faq: JSON.parse(raw) });
}

export async function saveTestimonials(_: unknown, formData: FormData) {
  const slug = formData.get("slug") as string;
  const raw  = formData.get("testimonials") as string;
  return updateModelField(slug, { testimonials: JSON.parse(raw) });
}

export async function saveSeo(_: unknown, formData: FormData) {
  const slug = formData.get("slug") as string;
  return updateModelField(slug, {
    seo: {
      title:       formData.get("seo_title"),
      description: formData.get("seo_description"),
    },
  });
}

export async function saveBio(_: unknown, formData: FormData) {
  const slug    = formData.get("slug") as string;
  const bioJson = formData.get("bioJson") as string;
  return updateModelField(slug, { bio_json: JSON.parse(bioJson) });
}

// ── Super-admin: create model ─────────────────────────────────

export async function createModel(_: unknown, formData: FormData) {
  await requireSuperAdmin();
  const slug  = (formData.get("slug") as string).toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const name  = formData.get("name") as string;
  const email = formData.get("email") as string;
  const serviceClient = createSupabaseServiceClient();

  // Insert model row
  const { error: insertErr } = await serviceClient.from("models").insert({
    slug,
    name,
    age: 18,
    city: "",
    tagline: "",
    availability: "",
    languages: ["English"],
    hero: { path: "", alt: name },
    gallery: [],
    services: [],
    not_offered: [],
    contact: {},
    faq: [{ q: "How do bookings work?", a: "" }],
    seo: { title: `${name} — Companion`, description: "" },
  });
  if (insertErr) return { error: insertErr.message };

  // Create auth user and set app_metadata
  const { data: userData, error: userErr } = await serviceClient.auth.admin.createUser({
    email,
    email_confirm: true,
    app_metadata: { role: "model", model_slug: slug },
  });
  if (userErr) return { error: userErr.message };

  // Insert profile
  await serviceClient.from("profiles").insert({
    user_id:    userData.user.id,
    role:       "model",
    model_slug: slug,
  });

  // Send password reset so user can set their own password
  await serviceClient.auth.admin.generateLink({
    type:  "recovery",
    email,
    options: { redirectTo: `${process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""}/admin/reset-password` },
  });

  redirect(`/admin/models/${slug}`);
}

// ── Gallery ───────────────────────────────────────────────────

export async function reorderGallery(_: unknown, formData: FormData) {
  const slug    = formData.get("slug") as string;
  const ordered = JSON.parse(formData.get("gallery") as string);
  return updateModelField(slug, { gallery: ordered });
}

export async function deleteGalleryItem(_: unknown, formData: FormData) {
  const slug = formData.get("slug") as string;
  await requireModelEdit(slug);
  const path = formData.get("path") as string;
  const supabase = createSupabaseServiceClient();

  const { data } = await supabase.from("models").select("gallery").eq("slug", slug).single();
  if (!data) return { error: "Model not found." };

  const gallery = (data.gallery as { path: string }[]).filter((g) => g.path !== path);
  const { error } = await supabase.from("models").update({ gallery }).eq("slug", slug);
  if (error) return { error: error.message };

  // Remove from storage (ignore error if file didn't exist)
  await supabase.storage.from("model-media").remove([path]);
  revalidateTag(`model:${slug}`, {});
  return { success: true };
}
