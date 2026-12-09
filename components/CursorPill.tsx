"use client";

import { useEffect, useRef } from "react";
import styles from "./CursorPill.module.css";

/** How far the pill sits from the pointer, so it never covers what is under it */
const OFFSET = 6;
/** Share of the remaining distance covered each frame: lower trails further behind */
const EASE = 0.18;

/**
 * A pill that follows the mouse while it is over the parent element (the card),
 * fading and scaling in on enter and out on leave. Mouse only: touch screens use the static badge.
 */
export function CursorPill({ label }: { label: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const pill = ref.current;
    const area = pill?.parentElement;
    if (!pill || !area) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0;

    const place = () => { pill.style.transform = `translate3d(${x}px, ${y}px, 0)`; };
    const tick = () => {
      x += (targetX - x) * EASE;
      y += (targetY - y) * EASE;
      place();
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const aim = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      targetX = event.clientX - box.left + OFFSET;
      targetY = event.clientY - box.top + OFFSET;
    };
    const enter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      aim(event);
      // Start at the pointer instead of flying in from the last spot
      x = targetX; y = targetY; place();
      pill.dataset.visible = "true";
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      aim(event);
      if (still) { x = targetX; y = targetY; place(); }
      else if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => { delete pill.dataset.visible; };

    area.addEventListener("pointerenter", enter);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointerenter", enter);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <span ref={ref} className={styles.follower} aria-hidden="true">
      <span className={styles.pill}>{label}</span>
    </span>
  );
}
