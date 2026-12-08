import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Header } from "@/components/Header";
import { dictionaries } from "@/content";
import type { Lang } from "@/content/types";

const meta = {
  title: "Components/Header",
  component: Header,
  parameters: { layout: "fullscreen", nextjs: { navigation: { pathname: "/en" } } },
  args: { lang: "en", nav: dictionaries.en.nav },
  render: (_, { globals }) => {
    const lang = globals.lang as Lang;
    return <Header lang={lang} nav={dictionaries[lang].nav} />;
  },
} satisfies Meta<typeof Header>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
