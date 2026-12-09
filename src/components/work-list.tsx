"use client";

import Link from "next/link";
import { type CSSProperties, useState } from "react";
import { WorkLogo } from "@/components/work-logo";
import { work } from "@/work";

// Resting lean per tile, so the stack looks dealt by hand.
const tilts = [-6, 8, -5, 4, -7];

/**
 * Everywhere I've worked, as a dealt stack of logo tiles. Hovering the
 * stack fans it out; hovering a tile lifts it and names it in the caption.
 */
export function WorkList() {
  const [on, setOn] = useState<number | null>(null);
  const job = on === null ? null : work[on];

  return (
    <div className="work-deck" onPointerLeave={() => setOn(null)}>
      <ul className="flex">
        {work.map((w, i) => (
          <li
            key={w.slug}
            style={
              {
                "--tilt": `${tilts[i % tilts.length]}deg`,
                zIndex: on === i ? 10 : i,
              } as CSSProperties
            }
          >
            <Link
              href={`/${w.slug}`}
              aria-label={`${w.name}, ${w.role}`}
              data-on={on === i}
              className="work-tile"
              onPointerEnter={() => setOn(i)}
              onFocus={() => setOn(i)}
              onBlur={() => setOn(null)}
            >
              <WorkLogo logo={w.logo} className="size-full rounded-[14px]" />
            </Link>
          </li>
        ))}
      </ul>

      <div aria-hidden className="mt-4 flex h-6 items-baseline gap-3 leading-6">
        {job ? (
          <>
            <span key={job.slug} className="work-caption min-w-0 truncate">
              <span style={{ color: job.color }}>{job.name}</span>
              <span className="text-muted"> · {job.role}</span>
            </span>
            <span key={`${job.slug}-cta`} className="work-cta">
              See what I did
            </span>
          </>
        ) : (
          <span key="rest" className="work-caption text-muted">
            Where I&apos;ve worked. Pick one to see what I did.
          </span>
        )}
      </div>
    </div>
  );
}
