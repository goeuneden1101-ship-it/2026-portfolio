"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Parallax.module.css";

/** Furthest the image moves from centre: 6% of its shorter side, at most 24px */
const RANGE = 24;
const RANGE_SHARE = 0.06;
/** Share of the remaining distance covered each frame: lower is softer */
const EASE = 0.1;

/**
 * While the mouse is over this image, the image drifts a little against it, easing softly,
 * and settles back to centre when the mouse leaves. Only the hovered image moves.
 * The image is zoomed in by just enough that its edges never show.
 * Off on touch screens and with reduced motion.
 */
export function Parallax({ children }: { children: ReactNode }) {
  const clipRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const clip = clipRef.current;
    const layer = layerRef.current;
    if (!clip || !layer || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    let x = 0, y = 0, tx = 0, ty = 0, frame = 0, range = 0, scale = 1;
    const measure = () => {
      const side = Math.min(clip.clientWidth, clip.clientHeight) || 1;
      range = Math.min(RANGE, side * RANGE_SHARE);
      scale = 1 + (range * 2 + 2) / side;
    };
    const render = () => {
      layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    };
    const tick = () => {
      x += (tx - x) * EASE;
      y += (ty - y) * EASE;
      render();
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = clip.getBoundingClientRect();
      // -1…1 across the image, inverted: the image drifts away from the pointer
      tx = -((event.clientX - box.left) / box.width * 2 - 1) * range;
      ty = -((event.clientY - box.top) / box.height * 2 - 1) * range;
      wake();
    };
    const leave = () => { tx = 0; ty = 0; wake(); };
    const resize = () => { measure(); render(); };

    // Zoom in from the start, so hovering never changes the size
    measure();
    render();
    clip.addEventListener("pointerenter", measure);
    clip.addEventListener("pointermove", move);
    clip.addEventListener("pointerleave", leave);
    addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      clip.removeEventListener("pointerenter", measure);
      clip.removeEventListener("pointermove", move);
      clip.removeEventListener("pointerleave", leave);
      removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div ref={clipRef} className={styles.clip}>
      <div ref={layerRef} className={styles.layer}>{children}</div>
    </div>
  );
}
