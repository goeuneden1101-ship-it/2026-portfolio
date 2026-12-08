import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/MediaFrame";
import { ProjectBlock } from "@/components/ProjectBlock";
import { dictionaries } from "@/content";
import { isLang, slugs, type Slug } from "@/content/types";
import styles from "./project.module.css";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => slugs.map((slug) => ({ slug }));

async function load(params: Props["params"]) {
  const { lang, slug } = await params;
  if (!isLang(lang) || !(slugs as readonly string[]).includes(slug)) notFound();
  const { projects, home } = dictionaries[lang];
  const card = home.cards.find((item) => item.slug === slug);
  return { lang, project: projects[slug as Slug], description: card?.summary };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project, description } = await load(params);
  return { title: `${project.title} — Goeun`, description: project.summary ?? description };
}

export default async function ProjectPage({ params }: Props) {
  const { lang, project } = await load(params);
  return (
    <main className={`container ${styles.page}`}>
      <header className={styles.intro}>
        <div className={styles.heading}>
          <h1 className="pre-line">{project.title}</h1>
          {project.summary && <p>{project.summary}</p>}
        </div>
        <dl className={styles.meta}>
          {project.meta.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd className="pre-line">{item.value}</dd>
            </div>
          ))}
        </dl>
      </header>
      <MediaFrame id={project.hero} lang={lang} shape="hero" priority />
      {project.sections.map((section, i) => (
        <div key={i} className={styles[section.layout]}>
          {section.blocks.map((block, j) => <ProjectBlock key={j} block={block} lang={lang} />)}
        </div>
      ))}
    </main>
  );
}
