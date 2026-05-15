import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        // Unsplash CDN — placeholder images; keep for dev/seed data
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-*",
      },
      {
        // Supabase Storage — uploaded model photos
        protocol: "https",
        hostname: "vplipqzmgtkvsykbtsrn.supabase.co",
        pathname: "/storage/v1/**",
      },
      {
        // Pexels CDN — marketing page imagery
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
};

export default nextConfig;
