import type { ComponentType } from "react";
import { LocalTime } from "./local-time";

export type DockLink = { label: string; href: string; icon: ComponentType<{ className?: string }> };

/** Taskbar pinned to the bottom of the viewport: links, then a live clock. */
export function Dock({ links, timeZone }: { links: DockLink[]; timeZone: string }) {
  return (
    <nav
      aria-label="Links"
      className="dock-in fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-[22px] border border-white/8 bg-[#1c1c1e]/75 p-1.5 shadow-[0_12px_40px_rgb(0_0_0/0.55),inset_0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl backdrop-saturate-150"
    >
      {links.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          className="group relative grid size-11 place-items-center rounded-2xl text-soft transition-[translate,scale,background-color,color] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:scale-110 hover:bg-white/8 hover:text-accent active:scale-95"
        >
          <Icon className="size-[19px]" />
          <span className="pointer-events-none absolute -top-9 rounded-lg bg-[#2c2c2e] px-2 py-1 text-xs font-medium whitespace-nowrap text-fg opacity-0 shadow-lg transition duration-150 group-hover:-translate-y-0.5 group-hover:opacity-100">
            {label}
          </span>
        </a>
      ))}

      <span className="mx-1 h-6 w-px bg-white/10" aria-hidden />

      <span className="flex items-center gap-2 pr-3 pl-1.5 text-[13px] font-medium text-soft">
        <span className="relative flex size-1.5" aria-hidden>
          <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative size-1.5 rounded-full bg-accent" />
        </span>
        <LocalTime timeZone={timeZone} />
      </span>
    </nav>
  );
}
