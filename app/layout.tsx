import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Inter,
  Raleway,
  DM_Sans,
  Playfair_Display,
  Montserrat,
} from "next/font/google";
import "./globals.css";
import { model } from "@/lib/model";
import { THEMES } from "@/lib/themes";
import { Template } from "@/lib/types";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AgeGate } from "@/components/AgeGate";

/* ── Editorial fonts ─────────────────────────────── */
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

/* ── Minimal fonts ───────────────────────────────── */
const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

/* ── Cinematic fonts ─────────────────────────────── */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

/* ── Per-template font pairings ──────────────────── */
const TEMPLATE_FONTS: Record<Template, { display: string; sans: string }> = {
  editorial: {
    display: `var(--font-cormorant), "Palatino Linotype", Georgia, serif`,
    sans:    `var(--font-inter), system-ui, sans-serif`,
  },
  minimal: {
    display: `var(--font-raleway), system-ui, sans-serif`,
    sans:    `var(--font-dm-sans), system-ui, sans-serif`,
  },
  cinematic: {
    display: `var(--font-playfair), "Palatino Linotype", Georgia, serif`,
    sans:    `var(--font-montserrat), system-ui, sans-serif`,
  },
  boudoir: {
    display: `var(--font-cormorant), "Palatino Linotype", Georgia, serif`,
    sans:    `var(--font-dm-sans), system-ui, sans-serif`,
  },
  couture: {
    display: `var(--font-raleway), system-ui, sans-serif`,
    sans:    `var(--font-inter), system-ui, sans-serif`,
  },
  noir: {
    display: `var(--font-playfair), "Palatino Linotype", Georgia, serif`,
    sans:    `var(--font-inter), system-ui, sans-serif`,
  },
};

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
  const theme = THEMES[model.theme];
  const fonts = TEMPLATE_FONTS[model.template];

  const cssVars = {
    "--color-canvas":    theme.canvas,
    "--color-surface":   theme.surface,
    "--color-surface-2": theme.surface2,
    "--color-fg":        theme.fg,
    "--color-muted":     theme.muted,
    "--color-accent":    model.accentHex ?? theme.accent,
    "--font-display":    fonts.display,
    "--font-sans":       fonts.sans,
  } as React.CSSProperties;

  const fontClasses = [
    cormorant.variable,
    inter.variable,
    raleway.variable,
    dmSans.variable,
    playfair.variable,
    montserrat.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontClasses} style={cssVars}>
      <body className="bg-canvas text-fg min-h-screen flex flex-col antialiased">
        <AgeGate name={model.name} />
        <Nav name={model.name} city={model.city} />
        <main className="flex-1">{children}</main>
        <Footer model={model} />
      </body>
    </html>
  );
}
