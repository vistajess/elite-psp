import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServiceClient } from "@/lib/supabase-server";
import { requireModelEdit } from "@/lib/auth";
import { validateAndProcessUpload } from "@/lib/images";
import { revalidateTag } from "next/cache";
import { randomUUID } from "crypto";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const slug = formData.get("slug") as string | null;
  const alt  = (formData.get("alt") as string | null) ?? "";
  const file = formData.get("file") as File | null;

  if (!slug || !file) {
    return NextResponse.json({ error: "slug and file are required" }, { status: 400 });
  }

  try {
    await requireModelEdit(slug);
  } catch {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const mimeType = file.type;
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  let processed;
  try {
    processed = await validateAndProcessUpload(buffer, mimeType);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 422 }
    );
  }

  const path = `${slug}/${randomUUID()}.${processed.ext}`;
  const supabase = createSupabaseServiceClient();

  const { error: uploadError } = await supabase.storage
    .from("model-media")
    .upload(path, processed.buffer, {
      contentType: processed.mimeType,
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  // Append to gallery array
  const { data: row } = await supabase
    .from("models")
    .select("gallery")
    .eq("slug", slug)
    .single();

  const existing = (row?.gallery as { path: string; alt: string; order: number }[]) ?? [];
  const nextOrder = existing.length > 0 ? Math.max(...existing.map((g) => g.order)) + 1 : 0;

  await supabase
    .from("models")
    .update({
      gallery: [...existing, { path, alt, order: nextOrder }],
    })
    .eq("slug", slug);

  revalidateTag(`model:${slug}`, {});

  return NextResponse.json({ path, order: nextOrder });
}
