import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers();
  const slug = h.get("x-model-slug");
  if (!slug) return [];

  const baseUrl = `https://${slug}.elite-psp.com`;
  const now = new Date();

  return [
    { url: baseUrl,                    lastModified: now, priority: 1 },
    { url: `${baseUrl}/about`,         lastModified: now, priority: 0.9 },
    { url: `${baseUrl}/services`,      lastModified: now, priority: 0.9 },
    { url: `${baseUrl}/gallery`,       lastModified: now, priority: 0.7 },
    { url: `${baseUrl}/faq`,           lastModified: now, priority: 0.6 },
    { url: `${baseUrl}/contact`,       lastModified: now, priority: 0.8 },
  ];
}
