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

/** `shown` is the weight last written to the page, so unchanged letters cost nothing */
type Letter = { el: HTMLSpanElement; cx: number; cy: number; weight: number; target: number; shown: number };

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
      el, cx: 0, cy: 0, weight: REST, target: REST, shown: REST,
    }));
    // The title's box in page coordinates, measured with the letters (never while the mouse moves)
    const area = { left: 0, top: 0, right: 0, bottom: 0 };
    let aimed = true;
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    // Colour: a radial gradient clipped to the letters, centred near the pointer (see .glow in CSS)
    const glow = { x: 0, y: 0, strength: 0, tx: 0, ty: 0, target: 0 };
    title.dataset.glow = "";

    // Letter centres in page coordinates, so scrolling needs no re-measure
    const measure = () => {
      const box = title.getBoundingClientRect();
      area.left = box.left + scrollX; area.right = box.right + scrollX;
      area.top = box.top + scrollY; area.bottom = box.bottom + scrollY;
      for (const letter of letters) {
        const box = letter.el.getBoundingClientRect();
        letter.cx = box.left + box.width / 2 + scrollX;
        letter.cy = box.top + box.height / 2 + scrollY;
      }
    };
    const aimGlow = () => {
      if (!pointer) { glow.target = 0; return; }
      glow.tx = pointer.x - area.left;
      glow.ty = pointer.y - area.top;
      // Fades in as the pointer nears the title, out as it leaves
      const dx = Math.max(area.left - pointer.x, 0, pointer.x - area.right);
      const dy = Math.max(area.top - pointer.y, 0, pointer.y - area.bottom);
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
      // Aim once per frame, however many mouse events arrived since the last one
      if (!aimed) { aim(); aimed = true; }
      let moving = false;
      for (const letter of letters) {
        const next = letter.weight + (letter.target - letter.weight) * EASE;
        if (Math.abs(letter.target - next) < 0.5) letter.weight = letter.target;
        else { letter.weight = next; moving = true; }
        // Whole weights only: each change re-lays out the line, so skip changes too small to see
        const shown = Math.round(letter.weight);
        if (shown !== letter.shown) { letter.shown = shown; letter.el.style.fontWeight = String(shown); }
      }
      glow.x += (glow.tx - glow.x) * GLOW_EASE;
      glow.y += (glow.ty - glow.y) * GLOW_EASE;
      glow.strength += (glow.target - glow.strength) * GLOW_EASE;
      if (Math.abs(glow.target - glow.strength) > 0.002 || Math.abs(glow.tx - glow.x) + Math.abs(glow.ty - glow.y) > 0.5) moving = true;
      else glow.strength = glow.target;
      const gx = `${glow.x.toFixed(1)}px`, gy = `${glow.y.toFixed(1)}px`, gs = glow.strength.toFixed(3);
      if (gx !== lastGlow[0]) title.style.setProperty("--glow-x", gx);
      if (gy !== lastGlow[1]) title.style.setProperty("--glow-y", gy);
      if (gs !== lastGlow[2]) title.style.setProperty("--glow-strength", gs);
      lastGlow = [gx, gy, gs];
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    let lastGlow = ["", "", ""];
    // Mouse events only note the pointer; the work happens in the next frame
    const wake = () => { aimed = false; if (!frame) frame = requestAnimationFrame(tick); };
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
