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
      <main className="mx-auto max-w-[692px] px-6 pt-28 text-base leading-[1.65] text-muted">
        <header className="rise flex items-center gap-3">
          <Image src={profile.avatar} alt="" width={40} height={40} preload className="size-10 rounded-full" />
          <div className="leading-6">
            <h1 className="morph font-medium text-fg">{profile.name}</h1>
            <p className="font-medium">{profile.role}</p>
          </div>
          <div className="ml-auto self-start pt-0.5">
            <ThemeToggle />
          </div>
        </header>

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

      {/* Krishna and Arjuna's rath, traced from a photo of the sculpture. One SVG per theme. */}
      <footer className="mx-auto mt-24 max-w-[960px] px-4 pb-40">
        {(["dark", "light"] as const).map((t) => (
          <Image
            key={t}
            src={`/rath-${t}.svg`}
            alt="Krishna and Arjuna's chariot, drawn by four horses"
            width={2620}
            height={1020}
            className={`rath-art rath-${t} h-auto w-full`}
          />
        ))}
      </footer>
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
    <section className="group/sec rise mt-28" style={delay(d)}>
      <h2 className="relative mb-5 leading-6 font-medium text-fg">
        {/* Hangs in the left gutter so the title lines up with the body text. */}
        <Icon className="absolute top-[3px] -left-7 size-[18px] text-fg max-sm:hidden" />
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
