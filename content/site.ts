import type { Lang } from "./types";

/**
 * Header links. A link that is not ready yet stays null and renders as plain text.
 * Links to other sites open in a new tab.
 */
export const siteLinks: { about: string | null; cv: Record<Lang, string | null>; contact: string | null } = {
  about: "https://www.linkedin.com/in/goeun1101/",
  // One CV per language
  cv: {
    en: "https://drive.google.com/file/d/1UenSNnnvH5JMQvQChceqKeL52eskWSe7/view?usp=sharing",
    ko: "https://drive.google.com/file/d/1wKArCqXL4mFp6MYl4SFeCmLmfbKvjc6H/view?usp=sharing",
  },
  contact: "mailto:goeuneden1101@gmail.com",
};

/**
 * Password for locked project cards (Card.locked). Change it here.
 * The site is static, so this only keeps casual visitors out: the page itself is still at its URL,
 * and the password is readable in the site's code.
 */
export const lockedPassword = "CHANGE-ME";
