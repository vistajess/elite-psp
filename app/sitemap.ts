import type { MetadataRoute } from "next";
import { model } from "@/lib/model";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${model.slug}.elite-psp.com`;
  const now = new Date();

  return [
    { url: baseUrl, lastModified: now, priority: 1 },
    { url: `${baseUrl}/about`, lastModified: now, priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified: now, priority: 0.9 },
    { url: `${baseUrl}/gallery`, lastModified: now, priority: 0.7 },
    { url: `${baseUrl}/faq`, lastModified: now, priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: now, priority: 0.8 },
  ];
}
