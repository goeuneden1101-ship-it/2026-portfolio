import Image from "next/image";
import type { Bubble } from "@/content/types";
import styles from "./ChatBubble.module.css";

export function ChatBubble({ bubble, side }: { bubble: Bubble; side: "left" | "right" }) {
  return (
    <li className={`${styles.row} ${styles[side]}`}>
      <div className={styles.person}>
        <div className={styles.avatar}>
          <Image src={bubble.avatar ?? "/images/common/avatar.png"} alt="" width={421} height={421} sizes="148px" />
        </div>
        {/* Inline so it takes the bubble's colour in both themes (Figma "Vector 1") */}
        <svg className={styles.tail} width="27.9217" height="26.7502" viewBox="0 0 27.9217 26.7502" fill="none" aria-hidden="true">
          <path d="M21.1803 25.6551L1.26659 6.9128C-1.3712 4.43017 0.385709 0 4.00805 0H23.9217C26.1309 0 27.9217 1.79086 27.9217 4V22.7423C27.9217 26.2478 23.733 28.0576 21.1803 25.6551Z" fill="var(--color-surface)" />
        </svg>
      </div>
      <div className={styles.message}>
        <p className={styles.bubble}>{bubble.text}</p>
        <p className={styles.author}>
          {bubble.name}
          {bubble.detail && <> <span>{bubble.detail}</span></>}
        </p>
      </div>
    </li>
  );
}
