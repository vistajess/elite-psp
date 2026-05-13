import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { model } from "@/lib/model";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AgeGate } from "@/components/AgeGate";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${model.slug}.elite-psp.com`),
  title: model.seo.title,
  description: model.seo.description,
  ...(model.seo.ogImage && {
    openGraph: {
      images: [{ url: model.seo.ogImage }],
      title: model.seo.title,
      description: model.seo.description,
    },
    twitter: {
      card: "summary_large_image",
      images: [model.seo.ogImage],
    },
  }),
  robots: { index: true, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
      style={{ "--color-accent": model.accentHex } as React.CSSProperties}
    >
      <body className="bg-canvas text-fg min-h-screen flex flex-col antialiased">
        <AgeGate name={model.name} />
        <Nav name={model.name} city={model.city} />
        <main className="flex-1">{children}</main>
        <Footer model={model} />
      </body>
    </html>
  );
}
