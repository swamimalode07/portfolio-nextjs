import { Fragment, type ComponentType } from "react";

export type DockLink = { label: string; href: string; icon: ComponentType<{ className?: string }> };

const PETALS = [0, 45, 90, 135, 180, 225, 270, 315];

/** The eight-petal rosette from the doorway frame's corners, in one thin line. */
function Rosette({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      {PETALS.map((r) => (
        <path
          key={r}
          d="M12 7.3C10.6 5.9 10.7 3.2 12 1.6c1.3 1.6 1.4 4.3 0 5.7Z"
          transform={`rotate(${r} 12 12)`}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <circle cx="12" cy="12" r="4.2" vectorEffect="non-scaling-stroke" />
      <circle cx="12" cy="12" r="1.9" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/**
 * Taskbar pinned to the bottom of the viewport: a small plaque drawn in the
 * same thin double rule as the doorway, with the frame's rosettes at its ends,
 * the section ornament on its crest, and diamond marks between the links.
 */
export function Dock({ links }: { links: DockLink[] }) {
  return (
    <nav aria-label="Links" className="dock dock-in fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center">
      <Rosette className="dock-rosette left-0" />
      <Rosette className="dock-rosette right-0 translate-x-full" />
      <span aria-hidden className="dock-crest" />
      {links.map(({ label, href, icon: Icon }, i) => (
        <Fragment key={label}>
          {i > 0 && <span aria-hidden className="dock-mark" />}
          <a
            href={href}
            aria-label={label}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="grid size-10 place-items-center text-muted transition-colors duration-200 outline-none hover:text-fg focus-visible:text-fg"
          >
            <Icon className="size-[17px]" />
          </a>
        </Fragment>
      ))}
    </nav>
  );
}
