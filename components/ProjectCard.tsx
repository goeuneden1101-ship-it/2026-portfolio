import Link from "next/link";
import type { Card, Lang } from "@/content/types";
import { dictionaries } from "@/content";
import { CursorPill } from "./CursorPill";
import { LockedCard } from "./LockedCard";
import { MediaFrame } from "./MediaFrame";
import { Parallax } from "./Parallax";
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
        <Parallax>
          <MediaFrame id={card.media} lang={lang} shape="card" priority={priority} />
        </Parallax>
        {/* Touch screens: a fixed label on the image */}
        {card.badge && <p className={styles.badge}>{card.badge}</p>}
      </div>
      {/* Mouse: the same label follows the pointer over the card */}
      {card.badge && <CursorPill label={card.badge} />}
    </>
  );
  if (card.locked) {
    return (
      <LockedCard slug={card.locked} lang={lang} copy={dictionaries[lang].home.password} title={card.title} className={styles.card}>
        {body}
      </LockedCard>
    );
  }
  return card.slug ? (
    <Link href={`/${lang}/work/${card.slug}`} className={styles.card}>{body}</Link>
  ) : (
    <article className={styles.card}>{body}</article>
  );
}
