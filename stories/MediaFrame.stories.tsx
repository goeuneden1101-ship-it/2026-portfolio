import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MediaFrame } from "@/components/MediaFrame";
import { dictionaries } from "@/content";

const meta = {
  title: "Components/MediaFrame",
  component: MediaFrame,
  args: { id: dictionaries.en.home.cards[0].media, lang: "en", shape: "card" },
  render: (args, { globals }) => <MediaFrame {...args} lang={globals.lang} />,
  decorators: [(Story) => <div style={{ maxWidth: 480 }}><Story /></div>],
} satisfies Meta<typeof MediaFrame>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Card: Story = {};
export const Square: Story = { args: { shape: "square" } };
export const Wide: Story = { args: { shape: "wide" } };
export const Hero: Story = { args: { shape: "hero" } };
export const Video: Story = { args: { id: "adminHero", shape: "hero" } };
