"use client";

import { useEffect, type CSSProperties } from "react";

type Pattern = "lines" | "dots" | "grid" | "rings" | "plain";
/** c = column span (of 12), r = row span, at = corner a texture fades from. */
type Tile = { c: number; r: number; p?: Pattern; at?: string };

// Hand-tuned mosaic; `grid-auto-flow: dense` packs it into a full-height wall.
// The right wall is the same list laid out right-to-left, so it mirrors.
const TILES: Tile[] = [
  { c: 2, r: 2, p: "lines", at: "50% 0%" },
  { c: 2, r: 1 },
  { c: 8, r: 2, p: "rings", at: "100% 0%" },
  { c: 2, r: 1, p: "dots", at: "50% 100%" },
  { c: 7, r: 2, p: "grid", at: "0% 0%" },
  { c: 5, r: 1 },
  { c: 5, r: 2, p: "dots", at: "100% 100%" },
  { c: 3, r: 3, p: "lines", at: "0% 0%" },
  { c: 6, r: 1 },
  { c: 3, r: 1, p: "plain" },
  { c: 4, r: 2, p: "grid", at: "100% 100%" },
  { c: 5, r: 2 },
  { c: 2, r: 2, p: "dots", at: "50% 0%" },
  { c: 9, r: 1, p: "lines", at: "100% 50%" },
  { c: 6, r: 2, p: "rings", at: "0% 100%" },
  { c: 3, r: 1 },
  { c: 3, r: 2, p: "grid", at: "50% 0%" },
  { c: 3, r: 1, p: "dots", at: "0% 0%" },
  { c: 4, r: 1 },
  { c: 8, r: 2, p: "lines", at: "100% 0%" },
  { c: 2, r: 3 },
  { c: 2, r: 1, p: "dots", at: "50% 50%" },
  { c: 5, r: 2, p: "grid", at: "0% 100%" },
  { c: 5, r: 1 },
  { c: 3, r: 2, p: "rings", at: "100% 0%" },
  { c: 7, r: 1, p: "lines", at: "0% 50%" },
  { c: 12, r: 1 },
  { c: 4, r: 2, p: "dots", at: "100% 0%" },
  { c: 8, r: 2, p: "grid", at: "0% 0%" },
];

function Wall({ side }: { side: "left" | "right" }) {
  return (
    <div className={`wall wall-${side}`} aria-hidden>
      {TILES.map((t, i) => (
        <div
          key={i}
          className="wtile"
          data-pattern={t.p ?? "plain"}
          style={{ gridColumn: `span ${t.c}`, gridRow: `span ${t.r}`, "--at": t.at, "--i": i } as CSSProperties}
        />
      ))}
    </div>
  );
}

/**
 * Fixed walls of boxes in both gutters. The cursor is a warm light that
 * catches the borders and surfaces of every box near it; a second, ambient
 * light drifts across the walls on its own.
 */
export function TileWall() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--px", `${e.clientX}px`);
        root.style.setProperty("--py", `${e.clientY}px`);
      });
    };
    const leave = () => {
      root.style.setProperty("--px", "-1000px");
      root.style.setProperty("--py", "-1000px");
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="walls">
      <Wall side="left" />
      <Wall side="right" />
    </div>
  );
}
