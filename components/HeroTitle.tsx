"use client";

import { useEffect, useRef } from "react";
import type { Dictionary } from "@/content/types";

/** Weight of each letter far from the pointer (the Figma weight, DM Sans Medium) */
const REST = 500;
/** Weight of the letter right under the pointer */
const NEAR = 200;
/** Letters within this distance of the pointer (px) take part, more the closer they are */
const RADIUS = 400;
/** Share of the remaining weight change covered each frame: about 0.4s to settle, as on the reference */
const EASE = 0.14;
/** The colour spot trails the pointer a little more softly than the weight */
const GLOW_EASE = 0.12;

/** Soft start and end, so there is no visible edge where the effect stops */
const smooth = (t: number) => t * t * (3 - 2 * t);

type Letter = { el: HTMLSpanElement; cx: number; cy: number; weight: number; target: number };

/** Splits a run of text into words (kept whole when lines wrap) of single letters */
function Letters({ text }: { text: string }) {
  return text.split(/(\s+)/).map((word, i) =>
    /^\s+$/.test(word) || !word ? word : (
      <span key={i} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
        {[...word].map((char, j) => <span key={j} data-letter="">{char}</span>)}
      </span>
    ),
  );
}

/**
 * The home page title. Letters near the mouse get thinner and paler, easing back as it moves away
 * (after extrafazant.nl). The colour is a soft radial gradient clipped to the text, so it fades
 * across and within letters with no hard edge. The serif accent word stays as it is: Instrument Serif
 * has a single weight. Off on touch screens and with reduced motion.
 */
export function HeroTitle({ hero, className }: { hero: Dictionary["home"]["hero"]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = ref.current;
    if (!title || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const letters: Letter[] = [...title.querySelectorAll<HTMLSpanElement>("[data-letter]")].map((el) => ({
      el, cx: 0, cy: 0, weight: REST, target: REST,
    }));
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    // Colour: a radial gradient clipped to the letters, centred near the pointer (see .glow in CSS)
    const glow = { x: 0, y: 0, strength: 0, tx: 0, ty: 0, target: 0 };
    title.dataset.glow = "";

    // Letter centres in page coordinates, so scrolling needs no re-measure
    const measure = () => {
      for (const letter of letters) {
        const box = letter.el.getBoundingClientRect();
        letter.cx = box.left + box.width / 2 + scrollX;
        letter.cy = box.top + box.height / 2 + scrollY;
      }
    };
    const aimGlow = () => {
      if (!pointer) { glow.target = 0; return; }
      const box = title.getBoundingClientRect();
      glow.tx = pointer.x - (box.left + scrollX);
      glow.ty = pointer.y - (box.top + scrollY);
      // Fades in as the pointer nears the title, out as it leaves
      const dx = Math.max(box.left + scrollX - pointer.x, 0, pointer.x - (box.right + scrollX));
      const dy = Math.max(box.top + scrollY - pointer.y, 0, pointer.y - (box.bottom + scrollY));
      const gap = Math.hypot(dx, dy);
      glow.target = gap >= RADIUS ? 0 : smooth(1 - gap / RADIUS);
      // Jump into place when appearing, so it does not slide in from the corner
      if (glow.strength < 0.01) { glow.x = glow.tx; glow.y = glow.ty; }
    };
    const aim = () => {
      aimGlow();
      for (const letter of letters) {
        const distance = pointer ? Math.hypot(pointer.x - letter.cx, pointer.y - letter.cy) : Infinity;
        const closeness = distance >= RADIUS ? 0 : smooth(1 - distance / RADIUS);
        letter.target = REST + (NEAR - REST) * closeness;
      }
    };
    const tick = () => {
      let moving = false;
      for (const letter of letters) {
        const next = letter.weight + (letter.target - letter.weight) * EASE;
        if (Math.abs(letter.target - next) < 0.5) {
          if (letter.weight !== letter.target) letter.el.style.fontWeight = String(Math.round(letter.target));
          letter.weight = letter.target;
          continue;
        }
        moving = true;
        letter.weight = next;
        letter.el.style.fontWeight = next.toFixed(1);
      }
      glow.x += (glow.tx - glow.x) * GLOW_EASE;
      glow.y += (glow.ty - glow.y) * GLOW_EASE;
      glow.strength += (glow.target - glow.strength) * GLOW_EASE;
      if (Math.abs(glow.target - glow.strength) > 0.002 || Math.abs(glow.tx - glow.x) + Math.abs(glow.ty - glow.y) > 0.5) moving = true;
      else glow.strength = glow.target;
      title.style.setProperty("--glow-x", `${glow.x.toFixed(1)}px`);
      title.style.setProperty("--glow-y", `${glow.y.toFixed(1)}px`);
      title.style.setProperty("--glow-strength", glow.strength.toFixed(3));
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { aim(); if (!frame) frame = requestAnimationFrame(tick); };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer = { x: event.pageX, y: event.pageY };
      wake();
    };
    const leave = () => { pointer = null; wake(); };
    let resizeTimer = 0;
    const resize = () => { clearTimeout(resizeTimer); resizeTimer = window.setTimeout(measure, 100); };

    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    addEventListener("pointermove", move, { passive: true });
    addEventListener("resize", resize, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      removeEventListener("pointermove", move);
      removeEventListener("resize", resize);
      document.documentElement.removeEventListener("pointerleave", leave);
      letters.forEach((letter) => letter.el.style.removeProperty("font-weight"));
      delete title.dataset.glow;
      ["--glow-x", "--glow-y", "--glow-strength"].forEach((name) => title.style.removeProperty(name));
    };
  }, []);

  const label = `${hero.before}${hero.accent}${hero.after} ${hero.line2}`;
  return (
    // Screen readers get the whole title from aria-label, not letter by letter
    <h1 ref={ref} className={className} aria-label={label}>
      <span aria-hidden="true">
        <Letters text={hero.before} />
        <em>{hero.accent}</em>
        <Letters text={hero.after} />
      </span>{" "}
      <span aria-hidden="true"><Letters text={hero.line2} /></span>
    </h1>
  );
}
