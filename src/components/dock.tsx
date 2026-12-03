import type { ComponentType } from "react";
import { LocalTime } from "./local-time";

export type DockLink = { label: string; href: string; icon: ComponentType<{ className?: string }> };

/** Taskbar pinned to the bottom of the viewport: a pill of icon circles, then a live clock. */
export function Dock({ links, timeZone }: { links: DockLink[]; timeZone: string }) {
  return (
    <nav
      aria-label="Links"
      className="dock-in fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-pill-edge bg-pill p-1.5"
    >
      {links.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          className="grid size-11 place-items-center rounded-full bg-chip text-fg"
        >
          <Icon className="size-[18px]" />
        </a>
      ))}

      <span className="flex h-11 items-center gap-2 rounded-full bg-chip px-4 text-[13px] font-medium text-fg tabular-nums">
        <span className="relative flex size-1.5" aria-hidden>
          <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative size-1.5 rounded-full bg-accent" />
        </span>
        <LocalTime timeZone={timeZone} />
      </span>
    </nav>
  );
}
