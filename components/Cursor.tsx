"use client";

import { useEffect, useRef } from "react";
import styles from "./Cursor.module.css";

/**
 * Spring for the ring: soft and just short of critically damped, so it glides after the pointer
 * (about 0.25s to catch up) and settles without bouncing. Lower stiffness trails further behind.
 */
const SPRING = { stiffness: 260, damping: 31.5, mass: 1 };

type State = "default" | "link" | "pill" | "hidden";

/**
 * A custom cursor: a small dot exactly at the pointer and a ring that trails it on a spring.
 * Over links and buttons the dot hides and the ring grows; pressing shrinks it a little.
 * Over project cards (which show their own pill) only the dot shows. Inside a dialog, over text
 * fields and video controls, the system cursor comes back. Mouse only; off with reduced motion.
 */
export function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current, ring = ringRef.current, dot = dotRef.current;
    if (!root || !ring || !dot) return;
    const query = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!query.matches) return;

    const html = document.documentElement;
    html.classList.add("has-custom-cursor");

    // Ring position and velocity; the dot uses the raw pointer
    let px = -100, py = -100, x = -100, y = -100, vx = 0, vy = 0, last = 0, frame = 0;
    const step = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 1 / 30);
      last = now;
      // Several small steps keep the stiff spring stable
      for (let i = 0; i < 4; i++) {
        const h = dt / 4;
        vx += ((-SPRING.stiffness * (x - px) - SPRING.damping * vx) / SPRING.mass) * h;
        vy += ((-SPRING.stiffness * (y - py) - SPRING.damping * vy) / SPRING.mass) * h;
        x += vx * h;
        y += vy * h;
      }
      ring.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      const settled = Math.abs(px - x) + Math.abs(py - y) < 0.1 && Math.abs(vx) + Math.abs(vy) < 1;
      if (settled) { x = px; y = py; ring.style.transform = `translate3d(${x}px, ${y}px, 0)`; frame = 0; last = 0; return; }
      frame = requestAnimationFrame(step);
    };

    const stateFor = (target: Element | null): State => {
      if (!target) return "default";
      if (target.closest("dialog, input, textarea, select, video[controls]")) return "hidden";
      if (target.closest("[data-cursor='pill']")) return "pill";
      if (target.closest("a, button, [role='button'], label, summary")) return "link";
      return "default";
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      // The attribute is set empty, so test for its presence, not its value
      const first = !("visible" in root.dataset);
      px = event.clientX; py = event.clientY;
      // Appear in place rather than flying in from the corner
      if (first) { x = px; y = py; vx = vy = 0; ring.style.transform = `translate3d(${x}px, ${y}px, 0)`; }
      dot.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      root.dataset.visible = "";
      root.dataset.state = stateFor(event.target as Element | null);
      if (!frame) frame = requestAnimationFrame(step);
    };
    const leave = () => { delete root.dataset.visible; };
    const down = () => { root.dataset.pressed = ""; };
    const up = () => { delete root.dataset.pressed; };

    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    html.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      html.classList.remove("has-custom-cursor");
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      html.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.cursor} aria-hidden="true" data-state="default">
      <div ref={ringRef} className={styles.follow}><div className={styles.ring} /></div>
      <div ref={dotRef} className={styles.follow}><div className={styles.dot} /></div>
    </div>
  );
}
