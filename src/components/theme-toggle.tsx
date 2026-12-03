"use client";

import { useRef, useSyncExternalStore, type CSSProperties } from "react";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

const readTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/**
 * The headline's toggle sticker, wired up as the light/dark switch.
 * The new theme grows out of the toggle in a circle (View Transitions),
 * falling back to an instant swap.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as const);
  const ref = useRef<HTMLButtonElement>(null);
  const next: Theme = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };

    const el = ref.current;
    if (!el || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }

    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      className="sticker cursor-pointer outline-none focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-accent focus-visible:[&>span]:ring-offset-2 focus-visible:[&>span]:ring-offset-bg"
      style={{ "--tilt": "-4deg", "--d": "560ms" } as CSSProperties}
    >
      <span className="flex h-[0.83em] w-[1.5em] items-center rounded-full border-[2.5px] border-white bg-accent p-[0.08em] shadow-[0_4px_12px_rgb(0_0_0/0.4)]">
        <span
          className="theme-knob grid size-[0.53em] place-items-center rounded-full bg-white text-accent"
          style={{ translate: theme === "dark" ? "calc(0.81em - 5px) 0" : "0 0" }}
        >
          {theme === "dark" ? <MoonIcon /> : <SunIcon />}
        </span>
      </span>
    </button>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[0.32em]" aria-hidden>
      <path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" className="size-[0.34em]" aria-hidden>
      <circle cx="12" cy="12" r="4.5" fill="currentColor" stroke="none" />
      <path d="M12 2v1.5M12 20.5V22M2 12h1.5M20.5 12H22M4.9 4.9l1 1M18.1 18.1l1 1M4.9 19.1l1-1M18.1 5.9l1-1" />
    </svg>
  );
}
