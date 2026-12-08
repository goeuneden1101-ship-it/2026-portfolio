import type { Preview } from "@storybook/nextjs-vite";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../app/tokens.css";
import "../app/globals.css";
import { dmSans, instrumentSerif, sourGummy } from "../app/fonts";

// Tokens are declared on :root, so the font variables have to live there too
document.documentElement.classList.add(dmSans.variable, instrumentSerif.variable, sourGummy.variable);

const preview: Preview = {
  tags: ["autodocs"],
  globalTypes: {
    lang: {
      description: "Language",
      toolbar: {
        title: "Language",
        icon: "globe",
        items: [{ value: "en", title: "English" }, { value: "ko", title: "한국어" }],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { lang: "en" },
  parameters: {
    nextjs: { appDirectory: true },
    options: { storySort: { order: ["Foundations", ["Colors", "Typography", "Spacing"], "Components"] } },
  },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.lang = globals.lang;
      return <Story />;
    },
  ],
};

export default preview;
