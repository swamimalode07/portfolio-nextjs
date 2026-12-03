"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <div className="flex items-center justify-between gap-4 rounded-[18px] bg-card py-3 pr-3 pl-5">
      <div className="min-w-0">
        <p className="text-[13px] leading-5 text-muted">Work inquiries</p>
        <a href={`mailto:${email}`} className="block truncate text-[15px] leading-[22px] font-semibold">
          {email}
        </a>
      </div>
      <button
        type="button"
        aria-label={copied ? "Copied" : "Copy email"}
        onClick={() => navigator.clipboard.writeText(email).then(() => setCopied(true))}
        className="relative grid size-10 shrink-0 place-items-center rounded-full bg-white/6 text-soft transition hover:bg-white/10 hover:text-fg active:scale-90"
      >
        <CopyIcon className={`absolute size-[18px] transition duration-200 ${copied ? "scale-50 opacity-0" : ""}`} />
        <CheckIcon className={`absolute size-[18px] text-accent transition duration-200 ${copied ? "" : "scale-50 opacity-0"}`} />
      </button>
    </div>
  );
}
