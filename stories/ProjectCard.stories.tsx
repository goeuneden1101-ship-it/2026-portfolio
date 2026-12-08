import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProjectCard } from "@/components/ProjectCard";
import { dictionaries } from "@/content";
import type { Lang } from "@/content/types";

const cards = dictionaries.en.home.cards;
const linked = cards.findIndex((card) => card.slug);
const unlinked = cards.findIndex((card) => !card.slug);

// Copy comes from the site content in the language picked in the toolbar
const show = (index: number): Story => ({
  render: (_, { globals }) => {
    const lang = globals.lang as Lang;
    return <ProjectCard card={dictionaries[lang].home.cards[index]} lang={lang} />;
  },
});

const meta = {
  title: "Components/ProjectCard",
  component: ProjectCard,
  args: { card: cards[0], lang: "en" },
  decorators: [(Story) => <div className="container"><Story /></div>],
} satisfies Meta<typeof ProjectCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Linked: Story = show(linked);
export const NotLinked: Story = show(unlinked);
