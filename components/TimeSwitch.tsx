"use client";

import { useEffect, useState } from "react";
import styles from "./TimeSwitch.module.css";

type City = "seoul" | "london";
type Theme = "light" | "dark";

const zones: Record<City, string> = { seoul: "Asia/Seoul", london: "Europe/London" };
/** Daytime in a city means the light theme */
const DAY_START = 7;
const DAY_END = 19;

const clock = (city: City, now: Date) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zones[city], hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZoneName: "short",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const hour = Number(get("hour"));
  // Seoul has no short zone name in en-GB; London switches between GMT and BST
  const zone = city === "seoul" ? "KST" : get("timeZoneName");
  return { label: `${zone} ${get("hour")}:${get("minute")}`, isDay: hour >= DAY_START && hour < DAY_END };
};

const applyTheme = (theme: Theme, city: City | null) => {
  const root = document.documentElement;
  if (theme === "dark") root.dataset.theme = "dark";
  else delete root.dataset.theme;
  try {
    sessionStorage.setItem("theme", theme);
    if (city) sessionStorage.setItem("themeCity", city);
    else sessionStorage.removeItem("themeCity");
  } catch {}
};

/**
 * Seoul and London clocks. Clicking a clock switches the site to that city's time of day:
 * light in the daytime, dark at night. The site starts light, with the city in daylight in focus.
 */
export function TimeSwitch({ label }: { label: string }) {
  const [now, setNow] = useState<Date | null>(null);
  const [picked, setPicked] = useState<City | null>(null);

  useEffect(() => {
    setNow(new Date());
    try {
      const city = sessionStorage.getItem("themeCity");
      if (city === "seoul" || city === "london") setPicked(city);
    } catch {}
    const timer = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(timer);
  }, []);

  const seoul = now ? clock("seoul", now) : null;
  const london = now ? clock("london", now) : null;

  // Before a pick: light, focused on whichever city is in daylight (Seoul when both or neither are)
  const daylight: City = london?.isDay && !seoul?.isDay ? "london" : "seoul";
  const focused = picked ?? daylight;
  const theme: Theme = picked && !(picked === "seoul" ? seoul : london)?.isDay ? "dark" : "light";

  // Keep the theme in step as the clocks pass sunrise or sunset
  useEffect(() => {
    if (now && picked) applyTheme(theme, picked);
  }, [now, picked, theme]);

  const pick = (city: City) => {
    // Clicking the city already picked goes back to the default
    const next = picked === city ? null : city;
    setPicked(next);
    if (!next) applyTheme("light", null);
  };

  const cities: [City, typeof seoul][] = [["seoul", seoul], ["london", london]];
  return (
    <div className={styles.pill} role="group" aria-label={label}>
      {theme === "dark" ? <Moon /> : <Sun />}
      {cities.map(([city, time]) => (
        <button
          key={city} type="button" className={styles.time} aria-pressed={focused === city}
          onClick={() => pick(city)}
        >
          {time?.label ?? (city === "seoul" ? "KST --:--" : "GMT --:--")}
        </button>
      ))}
    </div>
  );
}

// Figma "icons" component (sun 1 / moon 1), drawn in the text colour so they follow the theme
function Sun() {
  return (
    <svg className={styles.icon} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16.5 12C16.5 14.4853 14.4853 16.5 12 16.5C9.51472 16.5 7.5 14.4853 7.5 12C7.5 9.51472 9.51472 7.5 12 7.5C14.4853 7.5 16.5 9.51472 16.5 12Z" />
      <path d="M12 1.75V4.75M12 19.25V22.25M1.75 12H4.75M19.25 12H22.25M4.75 4.75L6.7 6.7M17.3 17.3L19.25 19.25M4.75 19.25L6.7 17.3M17.3 6.7L19.25 4.75" />
    </svg>
  );
}
function Moon() {
  return (
    <svg className={styles.icon} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 13.5C20.699 15.1108 19.9639 16.6088 18.8741 17.8326C17.7843 19.0563 16.381 19.9592 14.8157 20.444C13.2504 20.9288 11.5824 20.977 9.99168 20.5835C8.40096 20.1899 6.94788 19.3696 5.78917 18.2108C4.63045 17.0521 3.81007 15.599 3.41653 14.0083C3.02298 12.4176 3.0712 10.7496 3.55599 9.18432C4.04077 7.619 4.94372 6.21574 6.16744 5.12589C7.39116 4.03605 8.88921 3.30099 10.5 3C9.10761 4.39239 8.32538 6.28087 8.32538 8.25C8.32538 10.2191 9.10761 12.1076 10.5 13.5C11.8924 14.8924 13.7809 15.6746 15.75 15.6746C17.7191 15.6746 19.6076 14.8924 21 13.5Z" />
    </svg>
  );
}
