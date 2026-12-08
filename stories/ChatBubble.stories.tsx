import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ChatBubble } from "@/components/ChatBubble";

const meta = {
  title: "Components/ChatBubble",
  component: ChatBubble,
  args: {
    side: "left",
    bubble: { text: "As an employee, I want to save time and money looking for available parking spots.", name: "User A", detail: "26, Student" },
  },
  decorators: [(Story) => <ul style={{ maxWidth: 480, listStyle: "none" }}><Story /></ul>],
} satisfies Meta<typeof ChatBubble>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Left: Story = {};
export const Right: Story = { args: { side: "right" } };
