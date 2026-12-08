import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RichText } from "@/components/RichText";

const meta = { title: "Components/RichText", component: RichText } satisfies Meta<typeof RichText>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Paragraph: Story = { args: { copy: "Body text with a **bold phrase** inside." } };
export const List: Story = { args: { copy: ["First item", "Second item with **bold** text", "Third item"] } };
