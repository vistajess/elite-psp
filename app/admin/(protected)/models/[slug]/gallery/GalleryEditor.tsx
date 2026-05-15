"use client";

import { useActionState, useState, useRef, useTransition } from "react";
import { reorderGallery, deleteGalleryItem } from "@/app/admin/actions";
import type { AdminGalleryItem } from "@/lib/model";
import Image from "next/image";

const MAX_GALLERY = 20;

interface UploadState {
  uploading: boolean;
  error: string | null;
}

export function GalleryEditor({
  slug,
  initialGallery,
}: {
  slug: string;
  initialGallery: AdminGalleryItem[];
}) {
  const [gallery, setGallery] = useState<AdminGalleryItem[]>(initialGallery);
  const [upload, setUpload] = useState<UploadState>({ uploading: false, error: null });
  const [reorderState, reorderAction, reorderPending] = useActionState(reorderGallery, null);
  const [, startTransition] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const altRef  = useRef<HTMLInputElement>(null);

  async function handleUpload() {
    const file = fileRef.current?.files?.[0];
    if (!file) return;
    const alt = altRef.current?.value ?? "";

    setUpload({ uploading: true, error: null });
    const fd = new FormData();
    fd.append("slug", slug);
    fd.append("file", file);
    fd.append("alt", alt);

    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const json = await res.json();

    if (!res.ok) {
      setUpload({ uploading: false, error: json.error ?? "Upload failed" });
      return;
    }

    setUpload({ uploading: false, error: null });
    if (fileRef.current) fileRef.current.value = "";
    if (altRef.current) altRef.current.value = "";

    // Reload page to get fresh signed URL
    window.location.reload();
  }

  function moveUp(i: number) {
    if (i === 0) return;
    const next = [...gallery];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    setGallery(next.map((g, idx) => ({ ...g, order: idx })));
  }

  function moveDown(i: number) {
    if (i === gallery.length - 1) return;
    const next = [...gallery];
    [next[i], next[i + 1]] = [next[i + 1], next[i]];
    setGallery(next.map((g, idx) => ({ ...g, order: idx })));
  }

  function handleSaveOrder(e: React.FormEvent<HTMLFormElement>) {
    const ordered = gallery.map(({ path, alt, order }) => ({ path, alt, order }));
    (e.currentTarget.querySelector('input[name="gallery"]') as HTMLInputElement).value =
      JSON.stringify(ordered);
  }

  async function handleDelete(path: string) {
    if (!confirm("Remove this image from the gallery?")) return;
    const fd = new FormData();
    fd.append("slug", slug);
    fd.append("path", path);
    startTransition(async () => {
      await deleteGalleryItem(null, fd);
      setGallery((prev) => prev.filter((g) => g.path !== path));
    });
  }

  return (
    <div className="max-w-2xl space-y-8">
      {/* Upload */}
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.18em] text-white/40">Add image</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/webp,image/avif"
              className="text-sm text-white/60 file:mr-3 file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:text-white/70 hover:file:bg-white/20 file:transition-colors"
            />
            <input
              ref={altRef}
              type="text"
              placeholder="Alt text (describe the image)"
              className="w-full bg-white/5 border border-white/10 text-white/90 text-sm px-3 py-2 outline-none focus:border-accent/60 transition-colors"
            />
          </div>
          <button
            type="button"
            onClick={handleUpload}
            disabled={upload.uploading || gallery.length >= MAX_GALLERY}
            className="px-5 py-2 text-xs uppercase tracking-[0.2em] disabled:opacity-40 transition-opacity"
            style={{ backgroundColor: "#c8a96a", color: "#080808" }}
          >
            {upload.uploading ? "Uploading…" : "Upload"}
          </button>
        </div>
        {upload.error && <p className="text-xs text-red-400">{upload.error}</p>}
        {gallery.length >= MAX_GALLERY && (
          <p className="text-xs text-amber-400/80">Gallery is full (max {MAX_GALLERY} images).</p>
        )}
      </div>

      {/* Reorder + delete */}
      {gallery.length > 0 && (
        <form action={reorderAction} onSubmit={handleSaveOrder} className="space-y-4">
          <input type="hidden" name="slug" value={slug} />
          <input type="hidden" name="gallery" />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {gallery.map((item, i) => (
              <div key={item.path} className="relative group">
                <div className="relative aspect-[3/4] overflow-hidden bg-white/5">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/60 px-1.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => moveUp(i)}
                      disabled={i === 0}
                      className="text-xs text-white/60 hover:text-white disabled:opacity-30 px-1"
                      title="Move left"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => moveDown(i)}
                      disabled={i === gallery.length - 1}
                      className="text-xs text-white/60 hover:text-white disabled:opacity-30 px-1"
                      title="Move right"
                    >
                      →
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.path)}
                    className="text-xs text-red-400/70 hover:text-red-400 px-1"
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
                <p className="mt-1 text-xs text-white/30 truncate">{item.alt || "—"}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={reorderPending}
              className="px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-sans transition-opacity disabled:opacity-50"
              style={{ backgroundColor: "#c8a96a", color: "#080808" }}
            >
              {reorderPending ? "Saving…" : "Save order"}
            </button>
            {reorderState?.success && <span className="text-xs text-emerald-400">Order saved ✓</span>}
            {reorderState?.error  && <span className="text-xs text-red-400">{reorderState.error}</span>}
          </div>
        </form>
      )}

      {gallery.length === 0 && (
        <p className="text-sm text-white/30">No images yet. Upload one above.</p>
      )}
    </div>
  );
}
