import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Inter,
  Raleway,
  DM_Sans,
  Playfair_Display,
  Montserrat,
} from "next/font/google";
import "@/app/globals.css";
import { getModel, getModelSlug } from "@/lib/model";
import { THEMES } from "@/lib/themes";
import { Template } from "@/lib/types";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AgeGate } from "@/components/AgeGate";

/* ── Fonts ───────────────────────────────────────────────── */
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

export async function generateMetadata(): Promise<Metadata> {
  const slug = await getModelSlug();
  if (!slug) return { title: "Elite PSP" };

  try {
    const model = await getModel(slug);
    return {
      metadataBase: new URL(`https://${slug}.elite-psp.com`),
      title: model.seo.title,
      description: model.seo.description,
      robots: { index: true, follow: false },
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
    };
  } catch {
    return { title: "Elite PSP" };
  }
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const slug = await getModelSlug();

  if (!slug) {
    const fontClasses = [
      cormorant.variable,
      inter.variable,
      raleway.variable,
      dmSans.variable,
      playfair.variable,
      montserrat.variable,
    ].join(" ");
    return (
      <div
        className={`${fontClasses} min-h-screen flex flex-col antialiased`}
        style={
          {
            "--color-canvas":    "#0b0b0c",
            "--color-surface":   "#141415",
            "--color-surface-2": "#1e1e20",
            "--color-fg":        "#f2ede6",
            "--color-muted":     "#9a9a9a",
            "--color-accent":    "#c8a96a",
            "--font-display":    `var(--font-cormorant), "Palatino Linotype", Georgia, serif`,
            "--font-sans":       `var(--font-inter), system-ui, sans-serif`,
            backgroundColor: "var(--color-canvas)",
            color: "var(--color-fg)",
          } as React.CSSProperties
        }
      >
        <main className="flex-1">{children}</main>
      </div>
    );
  }

  let model;
  try {
    model = await getModel(slug);
  } catch {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <p className="text-sm opacity-50">Model not found.</p>
      </div>
    );
  }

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
    <div className={`${fontClasses} bg-canvas text-fg min-h-screen flex flex-col antialiased`} style={cssVars}>
      <AgeGate name={model.name} />
      <Nav name={model.name} city={model.city} />
      <main className="flex-1">{children}</main>
      <Footer model={model} />
    </div>
  );
}
