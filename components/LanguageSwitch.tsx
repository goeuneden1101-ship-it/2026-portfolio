"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { languages, type Lang } from "@/content/types";
import styles from "./Header.module.css";

export function LanguageSwitch({ lang, label }: { lang: Lang; label: string }) {
  const rest = usePathname().split("/").slice(2).join("/");
  return (
    <div className={styles.languages} role="group" aria-label={label}>
      {/* Figma order: KO, then EN */}
      {[...languages].reverse().map((code) => (
        <Link
          key={code}
          href={rest ? `/${code}/${rest}` : `/${code}`}
          hrefLang={code}
          lang={code}
          aria-label={code === "en" ? "English" : "한국어"}
          aria-current={code === lang ? "true" : undefined}
          scroll={false}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
