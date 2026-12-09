import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TimeSwitch } from "@/components/TimeSwitch";

// Live clocks. Clicking one switches the whole canvas to light or dark for that city's time of day
const meta = {
  title: "Components/TimeSwitch",
  component: TimeSwitch,
  args: { label: "Seoul and London time" },
  decorators: [(Story) => <div style={{ padding: 40, background: "var(--color-bg)" }}><Story /></div>],
} satisfies Meta<typeof TimeSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
