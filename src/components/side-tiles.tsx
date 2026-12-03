"use client";

import type { CSSProperties, PointerEvent } from "react";

type Pattern = "lines" | "dots" | "grid" | "rings" | "glow" | "plain";
type Tile = { col: string; row: number; pattern: Pattern; at: string };

// Mirrored box mosaics framing the column. `at` is the corner each texture
// fades out from.
const LEFT: Tile[] = [
  { col: "1 / span 2", row: 1, pattern: "lines", at: "50% 0%" },
  { col: "3 / span 2", row: 1, pattern: "plain", at: "50% 0%" },
  { col: "5 / span 8", row: 1, pattern: "glow", at: "20% 100%" },
  { col: "1 / span 7", row: 2, pattern: "grid", at: "0% 0%" },
  { col: "8 / span 5", row: 2, pattern: "dots", at: "100% 100%" },
  { col: "11 / span 2", row: 3, pattern: "lines", at: "50% 0%" },
];

const RIGHT: Tile[] = [
  { col: "1 / span 8", row: 1, pattern: "rings", at: "0% 100%" },
  { col: "9 / span 2", row: 1, pattern: "plain", at: "50% 0%" },
  { col: "11 / span 2", row: 1, pattern: "dots", at: "50% 0%" },
  { col: "1 / span 5", row: 2, pattern: "lines", at: "0% 0%" },
  { col: "6 / span 7", row: 2, pattern: "glow", at: "0% 100%" },
  { col: "1 / span 2", row: 3, pattern: "grid", at: "50% 0%" },
];

/** Spotlight: track the pointer inside a tile. */
function track(e: PointerEvent<HTMLDivElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function Side({ tiles, side }: { tiles: Tile[]; side: "left" | "right" }) {
  return (
    <div className={`tiles tiles-${side}`} aria-hidden>
      {tiles.map((t, i) => (
        <div
          key={i}
          className="tile"
          data-pattern={t.pattern}
          onPointerMove={track}
          style={
            {
              gridColumn: t.col,
              gridRow: t.row,
              "--at": t.at,
              "--i": side === "left" ? tiles.length - i : i,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Box mosaics in the side gutters; only on screens wide enough to have gutters. */
export function SideTiles() {
  return (
    <>
      <Side tiles={LEFT} side="left" />
      <Side tiles={RIGHT} side="right" />
    </>
  );
}
