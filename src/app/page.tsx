import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { IsoAwardIcon, IsoFolderIcon, IsoGlobeIcon, IsoPinIcon } from "@/components/iso-icons";
import { LinkmeLogo } from "@/components/linkme-logo";
import { WorkList } from "@/components/work-list";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile, projects, socials } from "@/content";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Home() {
  return (
    <>
      {/* A matched pair of pillars, brackets reaching in toward the doorway. */}
      <div aria-hidden className="jamb jamb-l" />
      <div aria-hidden className="jamb jamb-r" />

      <main className="door text-base leading-[1.65] text-muted">
        <span aria-hidden className="door-top" />
        <span aria-hidden className="door-side-l" />
        <span aria-hidden className="door-side-r" />
        <span aria-hidden className="door-bottom" />

        {/* The name, set in the arch like an inscription over the door. */}
        <header className="door-head rise flex flex-col items-center text-center">
          <Image src={profile.avatar} alt="" width={44} height={44} preload className="size-11 rounded-full" />
          <h1 className="mt-4 font-display text-[56px] leading-none text-fg">{profile.name}</h1>
          <p className="mt-1 font-medium">{profile.role}</p>
          <div className="mt-4">
            <ThemeToggle />
          </div>
        </header>

        <div aria-hidden className="ornament-rule">
          <i />
        </div>

        <Section title="Currently" icon={IsoPinIcon} d={80}>
          <p>
            The first design engineer at{" "}
            <a
              href="https://link.me"
              target="_blank"
              rel="noreferrer"
              aria-label="Linkme"
              className="group inline-block rounded-sm text-fg outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <LinkmeLogo className="inline-block h-[0.75em] w-auto align-[-0.02em]" />
            </a>
            . On the side I build{" "}
            <a href="https://rareui.com" target="_blank" rel="noreferrer" className="rareui">
              Rare UI
            </a>
            , an open-source library of rare, animated React components. Crafting design and iterating until everything
            feels right.
          </p>
        </Section>

        <Section title="Worked with" icon={IsoAwardIcon} d={160}>
          <WorkList />
        </Section>

        <Section title="Projects" icon={IsoFolderIcon} d={240}>
          <ul className="flex flex-col gap-7">
            {projects.map((p) => (
              <li key={p.name}>
                <a href={p.url} target="_blank" rel="noreferrer" className="group block leading-6">
                  <span className="flex items-baseline gap-2 text-fg">
                    <span className="morph">{p.name}</span>
                    {/* Allo turns a typed "->" into an arrow (clig). */}
                    <span
                      aria-hidden
                      className="-translate-x-1.5 text-accent opacity-0 transition duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-0 group-hover:opacity-100"
                    >
                      -&gt;
                    </span>
                    {p.meta && <span className="ml-auto text-sm text-muted tabular-nums">{p.meta}</span>}
                  </span>
                  <span className="block">{p.description}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="More" icon={IsoGlobeIcon} d={320}>
          <p>
            You can see more of my work on <A href={socials.x}>X</A> and more of my code on{" "}
            <A href={socials.github}>GitHub</A>.
          </p>
        </Section>
      </main>

      {/* The steps the doorway stands on. */}
      <div aria-hidden className="steps">
        <i style={{ width: "calc(var(--door) + 16px)" }} />
        <i style={{ width: "calc(var(--door) + 32px)" }} />
        <i style={{ width: "calc(var(--door) + 48px)" }} />
      </div>
    </>
  );
}

function Section({
  title,
  icon: Icon,
  d,
  children,
}: {
  title: string;
  icon: (props: { className?: string }) => ReactNode;
  d: number;
  children: ReactNode;
}) {
  return (
    <section className="group/sec rise mt-28 first-of-type:mt-0" style={delay(d)}>
      <h2 className="relative mb-4 font-display text-[26px] leading-8 text-fg">
        {/* Hangs in the left gutter so the title lines up with the body text. */}
        <Icon className="absolute top-[7px] -left-7 size-[18px] text-fg max-sm:hidden" />
        {title}
      </h2>
      {children}
    </section>
  );
}

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-fg underline decoration-line decoration-1 underline-offset-[3px] transition-colors hover:decoration-accent"
    >
      {children}
    </a>
  );
}
