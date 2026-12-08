import type { Work } from "@/work";

/** A company's mark on its own brand-coloured tile. Decorative: the name sits beside it. */
export function WorkLogo({ logo, className }: { logo: Work["logo"]; className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center overflow-hidden shadow-[inset_0_0_0_1px_var(--line)] ${className}`}
      style={{ background: logo.bg }}
    >
      {/* Tiny local marks, mostly SVG: nothing for next/image to optimise. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.src} alt="" className={logo.pad ? "size-[62%] object-contain" : "size-full object-cover"} />
    </span>
  );
}
