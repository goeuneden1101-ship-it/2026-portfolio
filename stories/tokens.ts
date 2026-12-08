import css from "../app/tokens.css?raw";

// Read straight from tokens.css, so new tokens show up here without edits.
// Only the first :root block: the later ones are language and screen-size overrides.
const root = css.slice(css.indexOf(":root {"), css.indexOf("}"));

export const tokens = [...root.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)].map(([, name, value]) => ({ name, value }));

export const tokensStartingWith = (prefix: string) => tokens.filter(({ name }) => name.startsWith(prefix));
