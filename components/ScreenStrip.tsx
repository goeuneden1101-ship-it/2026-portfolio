"use client";

import Image from "next/image";
import { useState } from "react";
import { media, type MediaId } from "@/content/media";
import type { Lang } from "@/content/types";
import { LoopingVideo } from "./LoopingVideo";
import styles from "./ScreenStrip.module.css";

type Props = { ids: MediaId[]; lang: Lang; beforeLabel?: { show: string; showing: string } };

const ratio = (aspectRatio = "1") => {
  const [w, h = "1"] = aspectRatio.split("/");
  return Number(w) / Number(h);
};

/** Screens side by side at equal height, with an optional before / after toggle */
export function ScreenStrip({ ids, lang, beforeLabel }: Props) {
  const [before, setBefore] = useState(false);
  const items = ids.map((id) => media[id]);
  // The first screen's background colours the frame
  const background = items[0].background === "transparent" ? undefined : items[0].background;

  return (
    <div className={styles.strip}>
      {beforeLabel && (
        <button
          type="button" className={styles.toggle} aria-pressed={before}
          onClick={() => setBefore((value) => !value)}
          onPointerEnter={(event) => event.pointerType === "mouse" && setBefore(true)}
          onPointerLeave={(event) => event.pointerType === "mouse" && setBefore(false)}
        >
          {before ? beforeLabel.showing : beforeLabel.show}
        </button>
      )}
      <div className={styles.frame} style={{ background }}>
        {items.map((item, i) => {
          const r = ratio(item.aspectRatio);
          const showBefore = before && item.before;
          return (
            <div key={ids[i]} className={styles.screen} style={{ aspectRatio: item.aspectRatio, flexGrow: r, ["--ratio" as string]: r }}>
              {item.video && !showBefore ? (
                <LoopingVideo className={styles.video} src={item.video} poster={item.src} label={item.alt[lang]} />
              ) : (
                <Image
                  src={showBefore ? item.before! : item.src} alt={item.alt[lang]} fill
                  sizes={`(max-width: 900px) 60vw, ${Math.round(Math.min(1000 / ids.length, 560 * r))}px`}
                  unoptimized={item.original}
                  style={{ objectFit: "contain" }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
