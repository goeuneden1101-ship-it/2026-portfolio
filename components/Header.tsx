import Link from "next/link";
import { siteLinks } from "@/content/site";
import type { Dictionary, Lang } from "@/content/types";
import { LanguageSwitch } from "./LanguageSwitch";
import styles from "./Header.module.css";

export function Header({ lang, nav }: { lang: Lang; nav: Dictionary["nav"] }) {
  const items = [
    { label: nav.about, href: siteLinks.about },
    { label: nav.cv, href: siteLinks.cv[lang] },
    { label: nav.contact, href: siteLinks.contact },
  ];
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href={`/${lang}`} className={styles.name}>Goeun</Link>
        <nav className={styles.nav} aria-label={nav.label}>
          <Link href={`/${lang}#work`}>{nav.work}</Link>
          {items.map(({ label, href }) =>
            href ? (
              <a key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {label}
              </a>
            ) : (
              <span key={label}>{label}</span>
            ),
          )}
        </nav>
        <LanguageSwitch lang={lang} label={nav.language} />
      </div>
    </header>
  );
}
