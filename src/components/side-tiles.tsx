import type { CSSProperties } from "react";

type Tile = { col: string; row: number };

// Mirrored box mosaics framing the column (from the wireframe).
const LEFT: Tile[] = [
  { col: "1 / span 2", row: 1 },
  { col: "3 / span 2", row: 1 },
  { col: "5 / span 8", row: 1 },
  { col: "1 / span 7", row: 2 },
  { col: "8 / span 5", row: 2 },
  { col: "11 / span 2", row: 3 },
];

const RIGHT: Tile[] = [
  { col: "1 / span 8", row: 1 },
  { col: "9 / span 2", row: 1 },
  { col: "11 / span 2", row: 1 },
  { col: "1 / span 5", row: 2 },
  { col: "6 / span 7", row: 2 },
  { col: "1 / span 2", row: 3 },
];

function Side({ tiles, side }: { tiles: Tile[]; side: "left" | "right" }) {
  return (
    <div className={`tiles tiles-${side}`} aria-hidden>
      {tiles.map((t, i) => (
        <div
          key={i}
          className="tile"
          style={
            { gridColumn: t.col, gridRow: t.row, "--i": side === "left" ? tiles.length - i : i } as CSSProperties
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
