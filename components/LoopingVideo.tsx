"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; poster: string; label: string; className?: string; fit?: "cover" | "contain" | "fill" };

/** Plays silently on a loop. Visitors who prefer reduced motion get the poster and controls instead. */
export function LoopingVideo({ src, poster, label, className, fit }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [controls, setControls] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setControls(true);
      return;
    }
    video.muted = true;
    // Blocked autoplay (e.g. low power mode): let the visitor start it
    video.play().catch((error: DOMException) => {
      if (error.name === "NotAllowedError") setControls(true);
    });
  }, []);

  return (
    <video
      ref={ref} className={className} src={src} poster={poster} aria-label={label} style={fit ? { objectFit: fit } : undefined}
      controls={controls} muted loop playsInline preload="metadata"
    />
  );
}
