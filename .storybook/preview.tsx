import type { Preview } from "@storybook/nextjs-vite";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../app/tokens.css";
import "../app/globals.css";
import { fontVariables } from "../app/fonts";

// Tokens are declared on :root, so the font variables have to live there too
document.documentElement.classList.add(...fontVariables.split(" "));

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
    theme: {
      description: "Colour theme",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [{ value: "light", title: "Light" }, { value: "dark", title: "Dark" }],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { lang: "en", theme: "light" },
  parameters: {
    nextjs: { appDirectory: true },
    options: { storySort: { order: ["Foundations", ["Colors", "Typography", "Spacing"], "Components"] } },
  },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.lang = globals.lang;
      if (globals.theme === "dark") document.documentElement.dataset.theme = "dark";
      else delete document.documentElement.dataset.theme;
      return <Story />;
    },
  ],
};

export default preview;
