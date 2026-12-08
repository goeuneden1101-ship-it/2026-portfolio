import { DM_Sans, Instrument_Serif, Sour_Gummy } from "next/font/google";

// Shared by the site layout and Storybook
export const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", adjustFontFallback: false });
export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument-serif",
});
// Chapter numbers. Figma uses the SemiExpanded italic instance (width 112.5)
export const sourGummy = Sour_Gummy({
  subsets: ["latin"], style: "italic", axes: ["wdth"], variable: "--font-sour-gummy",
});
