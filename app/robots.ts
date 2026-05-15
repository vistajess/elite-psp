import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers();
  const slug = h.get("x-model-slug");
  const baseUrl = slug
    ? `https://${slug}.elite-psp.com`
    : "https://elite-psp.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/terms", "/privacy"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
