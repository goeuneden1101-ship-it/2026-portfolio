import Image from "next/image";
import { media, type MediaId } from "@/content/media";
import type { Lang } from "@/content/types";
import { LoopingVideo } from "./LoopingVideo";
import styles from "./MediaFrame.module.css";

type Props = { id: MediaId; lang: Lang; shape: "hero" | "wide" | "square" | "short" | "card" | "fill"; priority?: boolean };

const sizes: Record<Props["shape"], string> = {
  hero: "(max-width: 1048px) 100vw, 1000px",
  wide: "(max-width: 1048px) 100vw, 1000px",
  square: "(max-width: 900px) 100vw, 480px",
  short: "(max-width: 900px) 100vw, 480px",
  card: "(max-width: 900px) 100vw, 480px",
  fill: "(max-width: 900px) 100vw, 560px",
};

export function MediaFrame({ id, lang, shape, priority }: Props) {
  const { src, background, fit, alt, fullBleed, video, aspectRatio, original, outlined } = media[id];
  const placed = typeof fit === "object";
  // An image placed wider than its frame needs a proportionally larger source
  const imageSizes = fullBleed ? "100vw" : placed && fit.width > 100 ? "(max-width: 900px) 214vw, 1000px" : sizes[shape];
  const box = placed
    ? { left: `${fit.left}%`, top: `${fit.top}%`, width: `${fit.width}%`, height: `${fit.height}%` }
    : { inset: 0 };

  return (
    <div className={`${styles.frame} ${styles[shape]} ${fullBleed ? styles.fullBleed : ""} ${outlined || shape === "short" ? styles.outlined : ""}`} style={{ background, aspectRatio }}>
      <div className={styles.box} style={box}>
        {video ? (
          <LoopingVideo className={styles.video} src={video} poster={src} label={alt[lang]} fit={placed ? "contain" : fit} />
        ) : (
          <Image
            src={src}
            alt={alt[lang]}
            fill
            sizes={imageSizes}
            preload={priority}
            unoptimized={original || src.endsWith(".gif")}
            // A placed image shows whole inside its box: never stretched, never cropped
            style={{ objectFit: placed ? "contain" : fit }}
          />
        )}
      </div>
    </div>
  );
}
