"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Furthest the image moves inside its frame, in px */
const RANGE = 8;
/** Share of the remaining distance covered each frame: lower is softer */
const EASE = 0.12;

type Props = {
  children: ReactNode;
  /** Applied to the frame, which stays still */
  className?: string;
  /**
   * For images that fill the frame edge to edge: zoom in by just enough (about 4%) to hide the edges
   * as the image moves. Images with a margin of their own (screens on a coloured or white frame) move unzoomed.
   */
  zoom?: boolean;
};

/**
 * While the mouse is over the frame, the image inside drifts a little against the pointer, easing softly,
 * and settles back when the mouse leaves. The frame itself stays put. Only the hovered image moves.
 * Off on touch screens and with reduced motion.
 */
export function Parallax({ children, className, zoom }: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const layer = layerRef.current;
    if (!frame || !layer || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, scale = 1;
    const measure = () => {
      const side = Math.min(frame.clientWidth, frame.clientHeight) || 1;
      scale = zoom ? 1 + (RANGE * 2 + 2) / side : 1;
    };
    const render = () => {
      layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    };
    const tick = () => {
      x += (tx - x) * EASE;
      y += (ty - y) * EASE;
      render();
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = frame.getBoundingClientRect();
      // -1…1 across the frame, inverted: the image drifts away from the pointer
      tx = -((event.clientX - box.left) / box.width * 2 - 1) * RANGE;
      ty = -((event.clientY - box.top) / box.height * 2 - 1) * RANGE;
      wake();
    };
    const leave = () => { tx = 0; ty = 0; wake(); };
    const resize = () => { measure(); render(); };

    measure();
    render();
    frame.addEventListener("pointermove", move);
    frame.addEventListener("pointerleave", leave);
    addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      frame.removeEventListener("pointermove", move);
      frame.removeEventListener("pointerleave", leave);
      removeEventListener("resize", resize);
      layer.style.transform = "";
    };
  }, [zoom]);

  return (
    <div ref={frameRef} className={className} style={{ overflow: "hidden" }}>
      <div ref={layerRef} style={{ height: "100%", willChange: "transform" }}>{children}</div>
    </div>
  );
}
