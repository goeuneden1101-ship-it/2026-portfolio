import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/ProjectCard";
import { dictionaries } from "@/content";
import { isLang } from "@/content/types";
import styles from "./home.module.css";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { hero, intro, cards } = dictionaries[lang].home;
  return (
    <main className="container">
      <section className={styles.hero}>
        <h1 className={styles.title}>
          <span>
            {hero.before}
            <em>{hero.accent}</em>
            {hero.after}
          </span>{" "}
          <span>{hero.line2}</span>
        </h1>
        <p className={`${styles.intro} pre-line`}>{intro}</p>
      </section>
      <section id="work" className={styles.cards}>
        {cards.map((card, i) => <ProjectCard key={card.media} card={card} lang={lang} priority={i === 0} />)}
      </section>
    </main>
  );
}
