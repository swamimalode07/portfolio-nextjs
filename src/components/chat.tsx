"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Reply = { label: string; href: string };

const TYPING_MS = 750;
const GAP_MS = 250;

/**
 * Plays the messages like an incoming chat the first time the card scrolls
 * into view: typing dots, then the bubble, one after another, then replies.
 */
export function Chat({ avatar, messages, replies }: { avatar: string; messages: string[]; replies: Reply[] }) {
  const ref = useRef<HTMLDivElement>(null);
  // shown = number of bubbles visible; typing = whether dots show for the next one.
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timers: number[] = [];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (reduced) {
          setShown(messages.length);
          return;
        }
        let t = 300;
        messages.forEach((_, i) => {
          timers.push(window.setTimeout(() => setTyping(true), t));
          t += TYPING_MS;
          timers.push(
            window.setTimeout(() => {
              setTyping(false);
              setShown(i + 1);
            }, t),
          );
          t += GAP_MS;
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [messages]);

  const done = shown === messages.length;
  const lastVisible = typing ? shown : shown - 1;

  return (
    <div ref={ref} className="flex min-h-[274px] flex-col justify-between gap-4 rounded-3xl bg-card p-4">
      <div className="flex flex-col gap-[3px]">
        {messages.slice(0, shown).map((m, i) => (
          <Row key={i} avatar={i === lastVisible ? avatar : undefined}>
            <p className="bubble-in w-fit max-w-[260px] rounded-[17px] bg-bubble px-3 py-[7px] text-[15px] leading-5 font-medium tracking-[-0.01em]">
              {m}
            </p>
          </Row>
        ))}
        {typing && (
          <Row avatar={avatar}>
            <p className="typing bubble-in flex w-fit gap-1 rounded-[17px] bg-bubble px-3.5 py-3.5" aria-label="typing">
              <span className="size-1.5 rounded-full bg-soft" />
              <span className="size-1.5 rounded-full bg-soft" />
              <span className="size-1.5 rounded-full bg-soft" />
            </p>
          </Row>
        )}
      </div>

      <div className="flex flex-col items-end gap-1.5">
        {done &&
          replies.map((r, i) => (
            <a
              key={r.label}
              href={r.href}
              target={r.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              style={{ "--d": `${i * 120}ms` } as CSSProperties}
              className="bubble-in-right rounded-full border-[1.5px] border-accent px-3.5 py-[7px] text-[15px] leading-5 font-semibold text-accent transition hover:bg-accent hover:text-bg active:scale-95"
            >
              {r.label}
            </a>
          ))}
      </div>
    </div>
  );
}

function Row({ avatar, children }: { avatar?: string; children: ReactNode }) {
  return (
    <div className="flex items-end gap-2">
      <div className="size-7 shrink-0">
        {avatar && <Image src={avatar} alt="" width={28} height={28} className="size-7 rounded-full" />}
      </div>
      {children}
    </div>
  );
}
