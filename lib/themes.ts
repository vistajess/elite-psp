import { Theme } from "@/lib/types";

export interface ThemeVars {
  canvas: string;
  surface: string;
  surface2: string;
  fg: string;
  muted: string;
  accent: string;
}

export const THEMES: Record<Theme, ThemeVars> = {
  champagne: {
    canvas:   "#0b0b0c",
    surface:  "#141415",
    surface2: "#1e1e20",
    fg:       "#f2ede6",
    muted:    "#9a9a9a",
    accent:   "#c8a96a",
  },

  petal: {
    canvas:   "#0e090c",
    surface:  "#180d11",
    surface2: "#221219",
    fg:       "#f5eeef",
    muted:    "#9e9092",
    accent:   "#c07b8e",
  },

  frost: {
    canvas:   "#0b0c0e",
    surface:  "#131417",
    surface2: "#1b1c21",
    fg:       "#f0f2f6",
    muted:    "#8c929e",
    accent:   "#b2bcc9",
  },

  ember: {
    canvas:   "#100b08",
    surface:  "#1a100c",
    surface2: "#241612",
    fg:       "#f5ede8",
    muted:    "#9c8a84",
    accent:   "#c07a56",
  },

  sage: {
    canvas:   "#09100d",
    surface:  "#0e1a14",
    surface2: "#14231b",
    fg:       "#eaf2ed",
    muted:    "#8a9e90",
    accent:   "#7aab8a",
  },
};
