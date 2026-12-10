import { notFound } from "next/navigation";
import { HeroTitle } from "@/components/HeroTitle";
import { ProjectCard } from "@/components/ProjectCard";
import { TimeSwitch } from "@/components/TimeSwitch";
import { dictionaries } from "@/content";
import { isLang } from "@/content/types";
import styles from "./home.module.css";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { hero, intro, timeLabel, cards } = dictionaries[lang].home;
  return (
    <main className="container">
      <section className={styles.hero}>
        <div className={styles.text}>
          <HeroTitle hero={hero} className={styles.title} />
          <p className={styles.intro}>{intro}</p>
        </div>
        <div className={styles.clock}>
          <TimeSwitch label={timeLabel} />
        </div>
      </section>
      <section id="work" className={styles.cards}>
        {cards.map((card) => <ProjectCard key={card.media} card={card} lang={lang} />)}
      </section>
    </main>
  );
}
