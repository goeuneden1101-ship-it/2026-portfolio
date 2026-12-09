import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/MediaFrame";
import { Parallax } from "@/components/Parallax";
import { ProjectCard } from "@/components/ProjectCard";
import { TimeSwitch } from "@/components/TimeSwitch";
import { dictionaries } from "@/content";
import type { MediaId } from "@/content/media";
import { isLang } from "@/content/types";
import styles from "./home.module.css";

/** Figma: one 560 × 469 tile, then a 2 × 2 grid of 210 × 229 tiles */
const galleryTiles: MediaId[] = ["homeGallery1", "homeGallery2", "homeGallery3", "homeGallery4"];

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { hero, intro, timeLabel, cards } = dictionaries[lang].home;
  return (
    <main className="container">
      <section className={styles.hero}>
        <div className={styles.text}>
          <h1 className={styles.title}>
            <span>
              {hero.before}
              <em>{hero.accent}</em>
              {hero.after}
            </span>{" "}
            <span>{hero.line2}</span>
          </h1>
          <p className={styles.intro}>{intro}</p>
        </div>
        <div className={styles.clock}>
          <TimeSwitch label={timeLabel} />
        </div>
      </section>
      <section className={styles.gallery}>
        {/* The bordered tile itself moves, so the image is never cropped */}
        <Parallax className={styles.large}>
          <MediaFrame id="homeReportCenter" lang={lang} shape="fill" priority />
        </Parallax>
        {galleryTiles.map((id) => (
          <Parallax key={id} className={styles.tile}>
            <MediaFrame id={id} lang={lang} shape="fill" />
          </Parallax>
        ))}
      </section>
      <section id="work" className={styles.cards}>
        {cards.map((card) => <ProjectCard key={card.media} card={card} lang={lang} />)}
      </section>
    </main>
  );
}
