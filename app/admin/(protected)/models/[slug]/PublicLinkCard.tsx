"use client";

import { useState } from "react";
import QRCode from "qrcode";

export function PublicLinkCard({
  publicUrl,
  pages,
}: {
  publicUrl: string;
  pages: Record<string, string>;
}) {
  const [copied, setCopied] = useState(false);
  const [qrSrc, setQrSrc] = useState<string | null>(null);

  async function copy() {
    await navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function toggleQr() {
    if (qrSrc) {
      setQrSrc(null);
    } else {
      const src = await QRCode.toDataURL(publicUrl, { width: 200, margin: 2 });
      setQrSrc(src);
    }
  }

  const PAGE_LABELS: Record<string, string> = {
    home:     "Home",
    about:    "About",
    services: "Services",
    gallery:  "Gallery",
    book:     "Book",
  };

  return (
    <div
      className="p-5 border"
      style={{ borderColor: "rgba(200,169,106,0.25)", backgroundColor: "rgba(200,169,106,0.04)" }}
    >
      <p className="text-xs uppercase tracking-[0.25em] text-[#c8a96a] mb-3">Your public site</p>

      <div className="flex items-center gap-2 flex-wrap">
        <a
          href={publicUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-white/70 hover:text-white transition-colors underline underline-offset-4"
        >
          {publicUrl}
        </a>
        <button
          onClick={copy}
          className="text-xs px-3 py-1 border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition-colors"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
        <button
          onClick={toggleQr}
          className="text-xs px-3 py-1 border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition-colors"
        >
          {qrSrc ? "Hide QR" : "QR code"}
        </button>
        <a
          href={publicUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs px-3 py-1 border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition-colors"
        >
          Open ↗
        </a>
      </div>

      {qrSrc && (
        <div className="mt-4 inline-block p-3 bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qrSrc} alt="QR code" width={200} height={200} />
        </div>
      )}

      {/* Quick page links */}
      <div className="mt-4 flex flex-wrap gap-2">
        {Object.entries(pages).map(([key, url]) => (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/30 hover:text-white/60 transition-colors underline underline-offset-2"
          >
            {PAGE_LABELS[key] ?? key}
          </a>
        ))}
      </div>
    </div>
  );
}
