import type { MetadataRoute } from "next";
import { model } from "@/lib/model";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = `https://${model.slug}.elite-psp.com`;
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
