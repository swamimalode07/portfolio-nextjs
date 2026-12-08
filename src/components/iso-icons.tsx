import type { ReactNode } from "react";

type IconProps = { className?: string };

/* Isometric icons in the style of Nucleo's free isometric set
   (nucleoapp.com/svg-isometric-icons): 24px grid, 1px stroke, tinted fill.
   The award, folder and globe are Nucleo's, split into parts so they can animate;
   the map pin is drawn to match. Colour follows currentColor. Animations live
   in globals.css and play while the parent section is hovered. */
const PAPER = { fill: "var(--bg)" };

function Iso({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible" // moving parts may leave the 24px box
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

/** Currently: a pin standing on an isometric ground disc. It pings on hover. */
export function IsoPinIcon({ className }: IconProps) {
  return (
    <Iso className={className}>
      {/* Ground disc: a circle seen at the isometric angle (ry = rx · tan 30°). */}
      <ellipse cx="12" cy="18.6" rx="8.5" ry="4.9" fill="currentColor" className="iso-tint" stroke="none" />
      <ellipse cx="12" cy="18.6" rx="8.5" ry="4.9" />
      {/* Location ping: rings spread from the tip across the disc on hover. */}
      <ellipse className="iso-ping" cx="12" cy="18.6" rx="8.5" ry="4.9" vectorEffect="non-scaling-stroke" />
      <ellipse className="iso-ping" cx="12" cy="18.6" rx="8.5" ry="4.9" vectorEffect="non-scaling-stroke" />
      <g>
        {/* Teardrop: circle r=5 at (12,7.5); tangent lines meet at the tip (12,18.6). */}
        <path d="M12 18.6L7.54 9.75A5 5 0 1 1 16.46 9.75Z" style={PAPER} />
        {/* Right half shaded, for depth. */}
        <path d="M12 2.5A5 5 0 0 1 16.46 9.75L12 18.6Z" fill="currentColor" className="iso-tint" stroke="none" />
        <path d="M12 18.6L7.54 9.75A5 5 0 1 1 16.46 9.75Z" />
        <circle cx="12" cy="7.5" r="1.9" style={PAPER} />
      </g>
    </Iso>
  );
}

/** Projects: Nucleo's folder, with the front flap as its own part so it can swing open. */
export function IsoFolderIcon({ className }: IconProps) {
  return (
    <Iso className={className}>
      {/* Spine thickness on the right. */}
      <path
        d="M17.8944 12.4472L7 7V8.5L12 11L17 13.5V23.5L19 22.5V14.2361C19 13.4785 18.572 12.786 17.8944 12.4472Z"
        fill="currentColor"
        className="iso-tint"
        stroke="none"
      />
      {/* Back panel with the tab, down the right side to the bottom corner. */}
      <path d="M7 8.37424V2.11803C7 1.37465 7.78231 0.891156 8.44721 1.22361L15.3614 4.68071C15.7654 4.88271 16.0569 5.25602 16.1549 5.69695L16.7935 8.57073C16.9241 9.15864 17.3128 9.65638 17.8514 9.92572L20.4472 11.2236C20.786 11.393 21 11.7393 21 12.118V20.5729C21 21.1411 20.679 21.6605 20.1708 21.9146L17.6708 23.1646C17.2485 23.3757 16.7515 23.3757 16.3292 23.1646" />
      {/* A sheet inside, revealed (and nudged up) when the flap opens. */}
      <g className="iso-sheet">
        <path d="M8.5 9.8L15 13.05V20.5L8.5 17.25Z" style={PAPER} />
        <path d="M10 12L13.5 13.75M10 14L12.5 15.25" />
      </g>
      {/* Front flap, hinged along its bottom edge. Filled so it hides the sheet when closed. */}
      <g className="iso-flap">
        <path
          d="M16.3292 23.1646L3.82918 16.9146C3.321 16.6605 3 16.1411 3 15.5729V8.11803C3 7.37465 3.78231 6.89116 4.44721 7.22361L16.4472 13.2236C16.786 13.393 17 13.7393 17 14.118V23"
          style={PAPER}
        />
        <path
          d="M5 13.191V10.9045C5 10.7187 5.19558 10.5978 5.3618 10.6809L9.72361 12.8618C9.893 12.9465 10 13.1196 10 13.309V15.5955C10 15.7813 9.80442 15.9022 9.6382 15.8191L5.27639 13.6382C5.107 13.5535 5 13.3804 5 13.191Z"
          fill="currentColor"
          className="iso-tint"
          stroke="none"
        />
      </g>
    </Iso>
  );
}

/** More: Nucleo's globe. The whole globe spins on hover. */
export function IsoGlobeIcon({ className }: IconProps) {
  return (
    <Iso className={className}>
      <g className="iso-globe">
        <path
          d="M21.8675 9.84608L20.6607 6.90692L19.513 5.19378L17.9381 3.82286L16.8695 3.24652L15.6152 2.8908C26.0632 9.7998 13.7191 25.2235 4.91517 19.0982L7.2585 21.0075L10.686 22.0975L13.6164 21.9053L16.5019 21.0853L18.7897 19.4396L20.5788 17.2703L21.4346 15.3132L21.8675 13.3379L22.079 11.6012L21.8675 9.84608Z"
          fill="currentColor"
          className="iso-tint"
          stroke="none"
        />
        <path d="M12 22L12 2" />
        <path d="M5.99999 3.9994C7.99999 3.49928 9.87868 3.87868 12 6C15.0553 7.20843 20.4854 13.8856 17.5753 20.3348" />
        <path d="M17.999 3.9994C15.999 3.49928 14.1203 3.87868 11.999 6C8.94271 7.20882 3.51004 13.8899 6.42653 20.3411" />
        <path d="M22 11.9999L21.799 11.3149C20.919 7.77536 17.2149 5.56753 12 5.99999C6.78508 5.56753 3.08102 7.77536 2.20097 11.3149L2 11.9999" />
        <path d="M21.8596 10.3402C21.8596 14.5545 17.523 18 12.0001 18C6.47727 18 2.13818 14.5332 2.13818 10.3188" />
        <circle cx="12" cy="12" r="10" />
      </g>
    </Iso>
  );
}

/** Worked with: Nucleo's award. It sways from its top edge on hover. */
export function IsoAwardIcon({ className }: IconProps) {
  return (
    <Iso className={className}>
      <g className="iso-award">
        <path
          d="M16.6544 22.1302L14.5952 23.1476V16.4604L16.4828 15.4676L16.6544 22.1302Z"
          fill="currentColor"
          className="iso-tint"
          stroke="none"
        />
        <path
          d="M9.89604 2.34225L7.94458 3.20949L10.2574 3.62511L12.6245 5.17905L14.4133 7.25698L15.8769 10.4733L16.2383 13.798C15.9672 14.5207 15.4107 15.9771 15.3529 16.0204C15.2951 16.0638 16.2804 15.6651 16.7804 15.4603L18.3343 13.6895L18.8311 11.516L18.1942 8.58634L17.3026 6.60489L15.1937 4.00071L13.1981 2.57123L11.3582 1.99099L9.89604 2.34225Z"
          fill="currentColor"
          className="iso-tint"
          stroke="none"
        />
        <path
          d="M9.63002 2.30011L9.41778 1.84739L9.40612 1.85286L9.39475 1.85892L9.63002 2.30011ZM17.0968 15.1916L17.3372 15.6299L17.3382 15.6294L17.0968 15.1916ZM13.2291 2.59406L13.4561 2.14856V2.14856L13.2291 2.59406ZM7.07544 3.66238L7.31071 4.10357L9.86529 2.7413L9.63002 2.30011L9.39475 1.85892L6.84017 3.22119L7.07544 3.66238ZM14.5918 16.5655L14.8322 17.0039L17.3372 15.6299L17.0968 15.1916L16.8563 14.7532L14.3513 16.1271L14.5918 16.5655ZM18.7799 11.6522H19.2799C19.2799 9.81916 18.6212 7.85568 17.5805 6.15739C16.5397 4.45909 15.0893 2.98073 13.4561 2.14856L13.2291 2.59406L13.0021 3.03957C14.4345 3.76941 15.7595 5.09978 16.7278 6.67988C17.6961 8.25998 18.2799 10.0446 18.2799 11.6522H18.7799ZM17.0968 15.1916L17.3382 15.6294C18.6186 14.9236 19.2799 13.5526 19.2799 11.6522H18.7799H18.2799C18.2799 13.3196 17.7163 14.2791 16.8554 14.7537L17.0968 15.1916ZM13.2291 2.59406L13.4561 2.14856C11.96 1.38624 10.5662 1.30902 9.41778 1.84739L9.63002 2.30011L9.84225 2.75283C10.6443 2.37681 11.7075 2.37994 13.0021 3.03957L13.2291 2.59406Z"
          fill="currentColor"
          stroke="none"
        />
        <path d="M10.7409 16.3599C13.79 17.9135 16.2618 16.3988 16.2618 12.9767C16.2618 9.55458 13.79 5.52097 10.7409 3.96738C7.69176 2.41378 5.21997 3.92849 5.21997 7.35059C5.21997 10.7727 7.69176 14.8063 10.7409 16.3599Z" />
        <path d="M7.94458 14.1004V19.3678C7.94458 19.7391 8.33496 19.9809 8.66736 19.8155L10.5485 18.8792C11.0011 18.654 11.5507 18.8019 11.8289 19.224L14.2796 22.941C14.4161 23.148 14.7383 23.0514 14.7383 22.8034V16.5814" />
        <path d="M16.6445 15.5618V21.3799C16.6445 21.7597 16.4293 22.1068 16.089 22.2757L14.6614 22.984" />
        <path
          d="M10.1797 7.195L9.49416 8.63651L8.06173 7.96385C7.88051 7.87875 7.70053 8.0832 7.80792 8.25216L8.93441 10.0245L8.4709 11.6528C8.43455 11.7805 8.53047 11.9076 8.66326 11.9076H10.333L11.9579 13.4825C12.0972 13.6175 12.3279 13.4951 12.2941 13.304L11.9366 11.284L13.007 10.7528C13.1548 10.6794 13.1552 10.4687 13.0077 10.3948L11.2462 9.51192L10.5517 7.22283C10.4987 7.04796 10.2582 7.02997 10.1797 7.195Z"
          fill="currentColor"
          stroke="none"
        />
      </g>
    </Iso>
  );
}
