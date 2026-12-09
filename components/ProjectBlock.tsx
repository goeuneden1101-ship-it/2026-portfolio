import type { Block, Lang } from "@/content/types";
import { ChatBubble } from "./ChatBubble";
import { MediaFrame } from "./MediaFrame";
import { RichText } from "./RichText";
import { ScreenFrame } from "./ScreenFrame";
import styles from "./ProjectBlock.module.css";

export function ProjectBlock({ block, lang }: { block: Block; lang: Lang }) {
  switch (block.type) {
    case "row":
      return (
        <section className={styles.row}>
          <h2 className={styles.heading}>{block.title}</h2>
          <RichText copy={block.body} />
        </section>
      );
    case "impact":
      return (
        <section className={styles.row}>
          <h2 className={styles.heading}>{block.title}</h2>
          <ul className={styles.impact}>
            {block.items.map((item) => (
              <li key={item.value}>
                <p className={styles.value}>{item.value}</p>
                <p className={styles.label}>{item.label}</p>
              </li>
            ))}
          </ul>
        </section>
      );
    case "feedback":
      return (
        <section className={styles.feedback}>
          <div className={styles.content}>
            <h2 className={`${styles.heading} pre-line`}>{block.title}</h2>
            <RichText copy={block.body} />
          </div>
          <ul className={styles.bubbles}>
            {block.bubbles.map((bubble, i) => (
              <ChatBubble key={i} bubble={bubble} side={i % 2 ? "right" : "left"} />
            ))}
          </ul>
        </section>
      );
    case "chapter":
      return (
        <section className={styles.chapter}>
          <p className={styles.number} aria-hidden="true">{block.number}</p>
          <h2 className={styles.chapterTitle}>{block.title}</h2>
          <RichText copy={block.body} />
        </section>
      );
    case "stage":
      return (
        <header className={styles.stage}>
          <p className={styles.stageNumber} aria-hidden="true">{block.number}</p>
          <h2 className={styles.chapterTitle}>{block.title}</h2>
        </header>
      );
    case "solution":
      return (
        <section className={styles.solution}>
          <div className={styles.content}>
            <h3 className={styles.heading}>{block.title}</h3>
            <RichText copy={block.body} />
          </div>
          <div className={styles.frames}>
            {block.frames.map((frame) => <ScreenFrame key={frame.media.join()} frame={frame} lang={lang} />)}
          </div>
        </section>
      );
    case "cards": {
      const variant = block.variant ?? "emoji";
      const markClass = { emoji: styles.mark, step: styles.step, figure: styles.figure }[variant];
      return (
        <section className={styles.cards}>
          {block.title && <h3 className={styles.subheading}>{block.title}</h3>}
          <ul>
            {block.items.map((item) => (
              <li key={item.title}>
                <p className={markClass} aria-hidden={variant === "emoji" || undefined}>{item.mark}</p>
                <p className={styles.cardTitle}>{item.title}</p>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>
      );
    }
    case "gallery": {
      const hasText = block.title || block.body;
      const bleed = !hasText && block.fullBleed;
      const images = (
        <div
          className={`${styles.images} ${hasText ? "" : styles.full} ${bleed ? styles.bleed : ""} ${bleed && block.background ? styles.band : ""}`}
          style={{ gridTemplateColumns: `repeat(${block.columns ?? 1}, minmax(0, 1fr))`, background: bleed ? block.background : undefined }}
        >
          {block.media.map((id) => <MediaFrame key={id} id={id} lang={lang} shape={hasText ? "square" : "wide"} />)}
        </div>
      );
      if (!hasText) return images;
      return (
        <section className={styles.gallery}>
          <div className={styles.content}>
            {block.title && <h3 className={styles.subheading}>{block.title}</h3>}
            {block.body && <RichText copy={block.body} />}
          </div>
          {images}
        </section>
      );
    }
    case "heading":
      return <h2 className={styles.heading}>{block.title}</h2>;
    case "horizontal":
      return (
        <section className={styles.horizontal}>
          <div className={styles.content}>
            <h3 className={styles.subheading}>{block.title}</h3>
            <RichText copy={block.body} />
          </div>
          <MediaFrame id={block.media} lang={lang} shape="square" />
        </section>
      );
    case "vertical":
      return (
        <section className={styles.vertical}>
          <div className={styles.content}>
            {block.title && <h2 className={styles.heading}>{block.title}</h2>}
            {block.subtitle && <h3 className={styles.subheading}>{block.subtitle}</h3>}
            <RichText copy={block.body} />
          </div>
          <MediaFrame id={block.media} lang={lang} shape="wide" />
        </section>
      );
  }
}
