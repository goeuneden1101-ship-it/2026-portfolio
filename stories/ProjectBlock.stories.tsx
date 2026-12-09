import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProjectBlock } from "@/components/ProjectBlock";
import { dictionaries } from "@/content";
import { slugs, type Block, type Lang } from "@/content/types";

const firstBlock = (type: Block["type"], lang: Lang) =>
  slugs
    .flatMap((slug) => dictionaries[lang].projects[slug].sections.flatMap((section) => section.blocks))
    .find((block) => block.type === type)!;

// Shows the first block of each type from the site content, in the toolbar language
const show = (type: Block["type"]): Story => ({
  render: (_, { globals }) => <ProjectBlock block={firstBlock(type, globals.lang)} lang={globals.lang} />,
});

const meta = {
  title: "Components/ProjectBlock",
  component: ProjectBlock,
  args: { block: firstBlock("row", "en"), lang: "en" },
  decorators: [(Story) => <div className="container"><Story /></div>],
} satisfies Meta<typeof ProjectBlock>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Row: Story = show("row");
export const Impact: Story = show("impact");
export const Feedback: Story = show("feedback");
export const Heading: Story = show("heading");
export const Horizontal: Story = show("horizontal");
export const Vertical: Story = show("vertical");
export const Chapter: Story = show("chapter");
export const Stage: Story = show("stage");
export const Solution: Story = show("solution");
export const Cards: Story = show("cards");
export const Gallery: Story = show("gallery");
