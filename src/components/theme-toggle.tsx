"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

const readTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/**
 * "light / dark" set in type: the active word sits heavier and rounder
 * (Allo's wght + ROND axes). The page itself switches instantly.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as const);
  const next: Theme = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      className="group flex cursor-pointer items-baseline gap-1.5 rounded-md text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span className="axis" data-on={theme === "light"}>
        light
      </span>
      <span className="text-line" aria-hidden>
        /
      </span>
      <span className="axis" data-on={theme === "dark"}>
        dark
      </span>
    </button>
  );
}
