"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

/**
 * Keeps the theme picked with the time switch across in-app navigation. Switching language swaps
 * <html lang>, and React then rewrites the element's attributes, dropping data-theme. This puts it
 * back before the browser paints. The first load is covered by the inline script in the layout.
 */
export function ThemeKeeper() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    try {
      const root = document.documentElement;
      if (sessionStorage.getItem("theme") === "dark") root.dataset.theme = "dark";
      else delete root.dataset.theme;
    } catch {}
  }, [pathname]);
  return null;
}
