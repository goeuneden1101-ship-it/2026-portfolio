import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import styles from "./foundations.module.css";
import { tokensStartingWith } from "./tokens";

function TypeScale() {
  return (
    <div className={styles.list}>
      {tokensStartingWith("--type-").map(({ name, value }) => {
        const tracking = name.startsWith("--type-body") ? "--tracking-body" : "--tracking-heading";
        return (
          <div key={name}>
            <p className={styles.name}>{name}</p>
            <p className={styles.value}>{value.replace(" var(--font-sans)", "")} · {tracking}</p>
            <p className={styles.sample} style={{ font: `var(${name})`, letterSpacing: `var(${tracking})` }}>
              가나다라마 The quick brown fox
            </p>
          </div>
        );
      })}
    </div>
  );
}

const meta = { title: "Foundations/Typography", component: TypeScale } satisfies Meta<typeof TypeScale>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Labels show the desktop values. Samples follow the screen width, as on the site. */
export const Scale: Story = {};

export const Accent: Story = {
  render: () => (
    <p style={{ font: "italic 400 60px/1.2 var(--font-accent)" }}>AI-powered</p>
  ),
};
