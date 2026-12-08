import type { ComponentType } from "react";

export type DockLink = { label: string; href: string; icon: ComponentType<{ className?: string }> };

/** Taskbar pinned to the bottom of the viewport: a pill of icon circles. */
export function Dock({ links }: { links: DockLink[] }) {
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
    </nav>
  );
}
