import { Archivo, DM_Sans, Instrument_Serif, Sour_Gummy, Space_Grotesk } from "next/font/google";

// Shared by the site layout and Storybook
export const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", adjustFontFallback: false });
export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument-serif",
});
// Chapter numbers. Figma uses the SemiExpanded italic instance (width 112.5)
export const sourGummy = Sour_Gummy({
  subsets: ["latin"], style: "italic", axes: ["wdth"], variable: "--font-sour-gummy",
});
// Stand-in for Roc Grotesk Wide (name, language and time pills), used at width 125
export const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
// Stage numbers
export const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: "400", variable: "--font-space-grotesk" });

export const fontVariables = [dmSans, instrumentSerif, sourGummy, archivo, spaceGrotesk].map((f) => f.variable).join(" ");
