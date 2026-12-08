import type { MediaId } from "./media";

export const languages = ["en", "ko"] as const;
export type Lang = (typeof languages)[number];
export const isLang = (value: string): value is Lang => (languages as readonly string[]).includes(value);

export const slugs = ["admin-dashboard", "bean-system", "ai-onboarding", "web-designs"] as const;
export type Slug = (typeof slugs)[number];

/**
 * Copy: wrap words in **double asterisks** for bold. An array renders as a bullet list.
 * In a string, a blank line (\n\n) starts a new paragraph, and lines starting with "- " list under the line above.
 */
export type Copy = string | string[];

export type Definition = { label: string; value: string };
export type Bubble = {
  text: string;
  name: string;
  detail?: string;
  /** Defaults to the shared avatar. Cropped to 148 × 138, as placed in Figma */
  avatar?: string;
};

/** mark: an emoji, a step number or a figure */
export type CardItem = { mark: string; title: string; body: string };

export type Block =
  | { type: "row"; title: string; body: Copy }
  | { type: "impact"; title: string; items: { value: string; label: string }[] }
  | { type: "feedback"; title: string; body: Copy; bubbles: Bubble[] }
  /** Centred chapter opener with a number, as in the project 01 story */
  | { type: "chapter"; number: string; title: string; body: Copy }
  /** Centred label and title that open a stage of the process */
  | { type: "stage"; label: string; title: string }
  /** Screens side by side at equal height. With beforeLabel, a button swaps in each screen's before image */
  | { type: "screens"; media: MediaId[]; beforeLabel?: { show: string; showing: string } }
  | { type: "cards"; title?: string; items: CardItem[]; variant?: "emoji" | "step" | "figure" }
  /** Text on the left and images on the right; without text, the images span the full width */
  | {
      type: "gallery"; title?: string; body?: Copy; media: MediaId[]; columns?: 1 | 3;
      /** Without text only: spans the full browser width on this background */
      fullBleed?: boolean; background?: string;
    }
  | { type: "heading"; title: string }
  | { type: "horizontal"; title: string; body: Copy; media: MediaId }
  | { type: "vertical"; title?: string; subtitle?: string; body: Copy; media: MediaId };

/**
 * overview: 120px padding, 80px gap / section: 80px padding, 40px gap
 * stack: 80px top padding, 80px gap / plain: no spacing of its own
 */
export type Section = { layout: "overview" | "section" | "stack" | "plain"; blocks: Block[] };

export type Project = {
  title: string;
  /** Shown under the title. Without it, the home card summary describes the page to search engines */
  summary?: string;
  meta: Definition[];
  hero: MediaId;
  sections: Section[];
};

export type Card = {
  /** null = not linked yet */
  slug: Slug | null;
  /** Not open yet: the card links nowhere and shows this label over its image on hover */
  upcoming?: string;
  company: string;
  title: string;
  summary: string;
  meta: Definition[];
  media: MediaId;
};

export type Dictionary = {
  siteTitle: string;
  siteDescription: string;
  nav: { label: string; work: string; about: string; cv: string; contact: string; language: string };
  home: {
    hero: { before: string; accent: string; after: string; line2: string };
    intro: string;
    cards: Card[];
  };
  projects: Record<Slug, Project>;
};
