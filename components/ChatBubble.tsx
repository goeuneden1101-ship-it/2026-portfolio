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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.tail} src="/images/common/bubble-tail.svg" alt="" />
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
