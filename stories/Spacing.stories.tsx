import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import styles from "./foundations.module.css";
import { tokensStartingWith } from "./tokens";

function SpacingScale() {
  return (
    <div className={styles.spacing}>
      {tokensStartingWith("--space-").map(({ name, value }) => (
        <div key={name}>
          <p className={styles.name}>{name} <span className={styles.value}>{value}</span></p>
          <div className={styles.bar} style={{ width: `var(${name})` }} />
        </div>
      ))}
    </div>
  );
}

const meta = { title: "Foundations/Spacing", component: SpacingScale } satisfies Meta<typeof SpacingScale>;
export default meta;

export const Scale: StoryObj<typeof meta> = {};
