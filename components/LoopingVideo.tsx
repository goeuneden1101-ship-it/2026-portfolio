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
      // autoPlay may already have started it
      video.pause();
      setControls(true);
      return;
    }
    video.muted = true;
    const start = () =>
      video.play().catch((error: DOMException) => {
        // Blocked autoplay (e.g. low power mode): let the visitor start it
        if (error.name === "NotAllowedError") setControls(true);
      });
    start();
    // Some browsers drop the first play() while the file is still loading: try again once it can play
    video.addEventListener("canplay", start, { once: true });
    return () => video.removeEventListener("canplay", start);
  }, []);

  return (
    <video
      ref={ref} className={className} src={src} poster={poster} aria-label={label} style={fit ? { objectFit: fit } : undefined}
      controls={controls} autoPlay muted loop playsInline preload="auto"
    />
  );
}
