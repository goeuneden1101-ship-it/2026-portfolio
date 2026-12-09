import Image from "next/image";
import { media } from "@/content/media";
import type { Lang, ScreenFrame as Frame } from "@/content/types";
import { LoopingVideo } from "./LoopingVideo";
import styles from "./ScreenFrame.module.css";

/** Figma "Frame" with "hilokal-screen-before" instances: screens in a coloured frame, optional captions above */
export function ScreenFrame({ frame, lang }: { frame: Frame; lang: Lang }) {
  return (
    <div className={styles.frame} style={{ background: frame.background }}>
      {frame.media.map((id, i) => {
        const item = media[id];
        const label = frame.labels?.[i];
        return (
          <figure key={id} className={styles.item} style={{ ["--count" as string]: frame.media.length }}>
            {label && <figcaption className={styles.label}>{label}</figcaption>}
            <div className={styles.screen}>
              {item.video ? (
                <LoopingVideo className={styles.media} src={item.video} poster={item.src} label={item.alt[lang]} fit="cover" />
              ) : (
                <Image src={item.src} alt={item.alt[lang]} fill sizes="(max-width: 600px) 45vw, 263px" unoptimized={item.original} style={{ objectFit: "cover" }} />
              )}
            </div>
          </figure>
        );
      })}
    </div>
  );
}
