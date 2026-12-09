"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Furthest the frame moves from its place, in px */
const RANGE = 10;
/** Share of the remaining distance covered each frame: lower is softer */
const EASE = 0.12;

/**
 * While the mouse is over it, the whole frame (image, border and all) drifts a little against the pointer,
 * easing softly, and settles back when the mouse leaves. Nothing is zoomed or cropped.
 * Only the hovered frame moves. Off on touch screens and with reduced motion.
 */
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    let x = 0, y = 0, tx = 0, ty = 0, frame = 0;
    const tick = () => {
      x += (tx - x) * EASE;
      y += (ty - y) * EASE;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = el.getBoundingClientRect();
      // Measure against the resting position, so the frame's own movement does not feed back
      const cx = box.left - x + box.width / 2;
      const cy = box.top - y + box.height / 2;
      tx = -Math.max(-1, Math.min(1, (event.clientX - cx) / (box.width / 2))) * RANGE;
      ty = -Math.max(-1, Math.min(1, (event.clientY - cy) / (box.height / 2))) * RANGE;
      wake();
    };
    const leave = () => { tx = 0; ty = 0; wake(); };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.style.transform = "";
    };
  }, []);

  return <div ref={ref} className={className} style={{ willChange: "transform" }}>{children}</div>;
}
