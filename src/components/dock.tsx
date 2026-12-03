import type { ComponentType } from "react";
import { LocalTime } from "./local-time";

export type DockLink = { label: string; href: string; icon: ComponentType<{ className?: string }> };

/** Taskbar pinned to the bottom of the viewport: links, then a live clock. */
export function Dock({ links, timeZone }: { links: DockLink[]; timeZone: string }) {
  return (
    <nav
      aria-label="Links"
      className="glass dock-in fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-0.5 rounded-full p-1.5"
    >
      {links.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          className="relative grid size-10 place-items-center rounded-full text-soft transition-colors duration-200 hover:text-fg"
        >
          <Icon className="size-[18px]" />
        </a>
      ))}

      <span className="relative mx-1.5 h-5 w-px bg-line" aria-hidden />

      <span className="relative flex items-center gap-2 pr-3.5 pl-1 text-[13px] font-medium text-soft tabular-nums">
        <span className="relative flex size-1.5" aria-hidden>
          <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative size-1.5 rounded-full bg-accent" />
        </span>
        <LocalTime timeZone={timeZone} />
      </span>
    </nav>
  );
}
