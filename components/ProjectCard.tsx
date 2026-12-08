import Link from "next/link";
import type { Card, Lang } from "@/content/types";
import { MediaFrame } from "./MediaFrame";
import styles from "./ProjectCard.module.css";

export function ProjectCard({ card, lang, priority }: { card: Card; lang: Lang; priority?: boolean }) {
  const body = (
    <>
      <div className={styles.text}>
        <div className={styles.intro}>
          <p className={styles.company}>{card.company}</p>
          <h2 className={styles.title}>{card.title}</h2>
          <p>{card.summary}</p>
        </div>
        <hr className={styles.divider} />
        <dl className={styles.meta}>
          {card.meta.map((item, i) => (
            <div key={i}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.media}>
        <MediaFrame id={card.media} lang={lang} shape="card" priority={priority} />
        {card.upcoming && <p className={styles.badge}>{card.upcoming}</p>}
      </div>
    </>
  );
  return card.slug && !card.upcoming ? (
    <Link href={`/${lang}/work/${card.slug}`} className={`${styles.card} ${styles.linked}`}>{body}</Link>
  ) : (
    <article className={`${styles.card} ${card.upcoming ? styles.upcoming : ""}`}>{body}</article>
  );
}
