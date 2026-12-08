import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import styles from "./foundations.module.css";
import { tokensStartingWith } from "./tokens";

function Swatches({ prefix }: { prefix: string }) {
  return (
    <div className={styles.grid}>
      {tokensStartingWith(prefix).map(({ name, value }) => (
        <div key={name}>
          <div className={styles.swatch} style={{ background: `var(${name})` }} />
          <p className={styles.name}>{name}</p>
          <p className={styles.value}>{value}</p>
        </div>
      ))}
    </div>
  );
}

const meta = { title: "Foundations/Colors", component: Swatches } satisfies Meta<typeof Swatches>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primitive: Story = { args: { prefix: "--black-" } };
export const Semantic: Story = { args: { prefix: "--color-" } };
