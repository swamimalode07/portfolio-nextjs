"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => mo.disconnect();
}

const readTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

const THEMES: Theme[] = ["light", "dark"];

function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem("theme", t);
  } catch {}
}

/**
 * Segmented "light | dark" pill. A thumb slides under the active word, which
 * also morphs heavier and rounder (Allo's wght + ROND axes). Equal columns keep
 * the weight change from shifting layout. The page itself switches instantly.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as const);

  return (
    <div
      role="group"
      aria-label="Theme"
      className="relative grid grid-cols-2 rounded-full bg-pill p-0.5 text-sm shadow-[0_0_0_1px_var(--pill-edge)]"
    >
      <span
        aria-hidden
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-chip shadow-[0_0_0_1px_var(--pill-edge),0_1px_2px_rgb(0_0_0/0.12)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{ transform: theme === "dark" ? "translateX(100%)" : undefined }}
      />
      {THEMES.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => setTheme(t)}
          aria-pressed={theme === t}
          className="axis relative cursor-pointer rounded-full px-3 py-0.5 text-center outline-none focus-visible:ring-2 focus-visible:ring-accent"
          data-on={theme === t}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
