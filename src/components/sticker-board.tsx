"use client";

import Image from "next/image";
import { useRef, type CSSProperties, type ReactNode } from "react";

/**
 * A collage of die-cut stickers about me, all drawn in code with Allo.
 * Laid out on a 640×420 design canvas; `--u` is one design pixel scaled
 * to the board's width (container query units), so it shrinks on phones.
 * Every sticker can be dragged around and comes to the front when grabbed.
 */

const W = 640;
const H = 420;

/** Design pixels → length that scales with the board. */
const u = (n: number) => `calc(var(--u) * ${n})`;

let topZ = 100;

function Sticker({
  x,
  y,
  r,
  i,
  children,
  style,
}: {
  x: number;
  y: number;
  r: number;
  i: number;
  children: ReactNode;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const offset = useRef({ x: 0, y: 0 });
  const drag = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);

  return (
    <div
      ref={ref}
      className="stk"
      style={{ left: u(x), top: u(y), "--r": `${r}deg`, "--i": i, ...style } as CSSProperties}
      onPointerDown={(e) => {
        const el = ref.current;
        if (!el) return;
        el.setPointerCapture(e.pointerId);
        el.style.zIndex = String(++topZ);
        el.dataset.dragging = "true";
        drag.current = { px: e.clientX, py: e.clientY, ox: offset.current.x, oy: offset.current.y };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        const el = ref.current;
        if (!d || !el) return;
        offset.current = { x: d.ox + e.clientX - d.px, y: d.oy + e.clientY - d.py };
        el.style.translate = `${offset.current.x}px ${offset.current.y}px`;
      }}
      onPointerUp={() => {
        drag.current = null;
        delete ref.current?.dataset.dragging;
      }}
      onPointerCancel={() => {
        drag.current = null;
        delete ref.current?.dataset.dragging;
      }}
    >
      {children}
    </div>
  );
}

/** Bubble lettering: a thick light outline + hard drop shadow behind the fill. */
function Bubble({
  text,
  size,
  fill,
  outline,
  shadow,
  stroke = 16,
}: {
  text: string;
  size: number;
  fill: string;
  outline: string;
  shadow: string;
  stroke?: number;
}) {
  return (
    <span className="relative block leading-none whitespace-nowrap" style={{ fontSize: u(size) }}>
      {/* Hard shadow: the outlined letters again, dropped down. */}
      <span
        aria-hidden
        className="absolute inset-0"
        style={{ color: shadow, WebkitTextStroke: `${u(stroke)} ${shadow}`, translate: `0 ${u(stroke * 0.55)}` }}
      >
        {text}
      </span>
      <span
        aria-hidden
        className="absolute inset-0"
        style={{ color: outline, WebkitTextStroke: `${u(stroke)} ${outline}` }}
      >
        {text}
      </span>
      <span className="relative" style={{ color: fill }}>
        {text}
      </span>
    </span>
  );
}

const ROUND = { fontVariationSettings: '"ROND" 100' } as const;

export function StickerBoard({ avatar }: { avatar: string }) {
  return (
    <div className="board" role="img" aria-label="A pile of stickers: Swami, Rare UI with 2.7k stars, 1.4M+ pageviews, first design engineer at Linkme, taste over slop.">
      <div className="board-canvas" style={{ aspectRatio: `${W} / ${H}` }}>
        {/* Stats receipt */}
        <Sticker x={22} y={40} r={-6} i={0}>
          <div
            className="rounded-[calc(var(--u)*14)] bg-[#dcd2ff] text-[#3b1fa8]"
            style={{ width: u(176), padding: `${u(12)} ${u(14)}`, border: `${u(3)} solid #8b6dff` }}
          >
            {[
              ["PAGEVIEWS", "1.4M+"],
              ["STARS", "2.7k"],
              ["FOLLOWERS", "3k"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between whitespace-nowrap">
                <span className="font-bold tracking-[0.12em]" style={{ fontSize: u(9) }}>
                  {k}
                </span>
                <span className="font-semibold tabular-nums" style={{ fontSize: u(22) }}>
                  {v}
                </span>
              </div>
            ))}
            <div className="border-t border-dashed border-[#8b6dff]" style={{ margin: `${u(6)} 0` }} />
            <div className="flex items-baseline justify-between">
              <span className="font-bold tracking-[0.12em]" style={{ fontSize: u(9) }}>
                VIBES
              </span>
              <span className="font-semibold tabular-nums" style={{ fontSize: u(22) }}>
                100%
              </span>
            </div>
          </div>
        </Sticker>

        {/* Big star */}
        <Sticker x={176} y={-6} r={-12} i={1}>
          <Bubble text="★" size={70} fill="#ffd23f" outline="#ff9f1c" shadow="#a84f00" stroke={8} />
        </Sticker>

        {/* Rare UI ticket */}
        <Sticker x={226} y={24} r={4} i={2}>
          <div
            className="ticket bg-[#2b2bd9] whitespace-nowrap text-[#c3cbff]"
            style={{ width: u(224), padding: `${u(10)} ${u(22)} ${u(12)}`, borderRadius: u(10) }}
          >
            <div
              className="flex justify-between font-bold tracking-[0.14em] border-b border-dashed border-[#6f78ff]"
              style={{ fontSize: u(9), paddingBottom: u(6) }}
            >
              <span>OPEN SOURCE</span>
              <span>rareui.com</span>
            </div>
            <div className="flex items-end justify-between" style={{ marginTop: u(6) }}>
              <span className="font-extrabold text-[#ffd23f] leading-none" style={{ fontSize: u(40), ...ROUND }}>
                Rare UI
              </span>
              <span className="font-bold leading-none tabular-nums" style={{ fontSize: u(15) }}>
                ★ 2.7k
              </span>
            </div>
          </div>
        </Sticker>

        {/* Sparkle */}
        <Sticker x={448} y={6} r={0} i={3}>
          <span className="block leading-none text-[#c39bff]" style={{ fontSize: u(36) }}>
            ✦
          </span>
        </Sticker>

        {/* Die-cut cat */}
        <Sticker x={478} y={16} r={8} i={4}>
          <Image
            src={avatar}
            alt=""
            width={240}
            height={240}
            draggable={false}
            className="rounded-full bg-white object-cover"
            style={{ width: u(118), height: u(118), border: `${u(5)} solid #fff` }}
          />
        </Sticker>

        {/* ⌘K keycap */}
        <Sticker x={430} y={150} r={-9} i={5}>
          <span
            className="block bg-[#fff4e2] font-bold leading-none text-[#7a3b00]"
            style={{
              fontSize: u(26),
              padding: `${u(10)} ${u(14)} ${u(12)}`,
              borderRadius: u(12),
              border: `${u(2)} solid #f0d6b0`,
              boxShadow: `inset 0 ${u(-5)} 0 #e8c99c`,
            }}
          >
            ⌘ K
          </span>
        </Sticker>

        {/* Orange heart */}
        <Sticker x={572} y={150} r={14} i={6}>
          <Bubble text="♥" size={58} fill="#ff8a1f" outline="#ffe7c7" shadow="#7a2e00" stroke={8} />
        </Sticker>

        {/* "Swami." in bubble letters */}
        <Sticker x={30} y={156} r={-5} i={7}>
          <span className="block font-black" style={ROUND}>
            <Bubble text="Swami." size={108} fill="#ff8a1f" outline="#ffe7c7" shadow="#5b1f00" />
          </span>
        </Sticker>

        {/* Round badge with text on a circle */}
        <Sticker x={476} y={236} r={-10} i={8}>
          <div
            className="relative grid place-items-center rounded-full bg-[#ffb14a] text-[#6b2a00]"
            style={{ width: u(136), height: u(136), border: `${u(4)} solid #c25a00` }}
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
              <defs>
                <path id="badge-ring" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
              </defs>
              <text fill="currentColor" fontSize="8.6" fontWeight="800" letterSpacing="1.5">
                <textPath href="#badge-ring">FIRST DESIGN ENGINEER · LINKME ·</textPath>
              </text>
            </svg>
            <span className="font-black leading-none" style={{ fontSize: u(30), ...ROUND }}>
              №1
            </span>
          </div>
        </Sticker>

        {/* taste > slop */}
        <Sticker x={26} y={312} r={6} i={9}>
          <span
            className="block rounded-full bg-[#ff7ab6] font-extrabold leading-none whitespace-nowrap text-[#5c0030]"
            style={{ fontSize: u(24), padding: `${u(10)} ${u(18)}`, border: `${u(4)} solid #fff`, ...ROUND }}
          >
            taste &gt; slop
          </span>
        </Sticker>

        {/* Component pill */}
        <Sticker x={250} y={322} r={-3} i={10}>
          <span
            className="block rounded-[calc(var(--u)*12)] bg-[#c6f432] font-bold leading-none whitespace-nowrap text-[#1d4d00]"
            style={{ fontSize: u(22), padding: `${u(10)} ${u(16)}`, border: `${u(4)} solid #2f7a00` }}
          >
            &lt;WebSearch/&gt;
          </span>
        </Sticker>
      </div>
    </div>
  );
}
