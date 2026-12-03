import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Dock } from "@/components/dock";
import { GitHubIcon, GlobeIcon, MailIcon, XIcon } from "@/components/icons";
import { StickerBoard } from "@/components/sticker-board";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile, projects, socials } from "@/content";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Home() {
  const links = [
    { label: "X", href: socials.x, icon: XIcon },
    { label: "GitHub", href: socials.github, icon: GitHubIcon },
    { label: "Website", href: socials.website, icon: GlobeIcon },
    { label: "Email", href: `mailto:${profile.email}`, icon: MailIcon },
  ];

  return (
    <>
      <main className="mx-auto max-w-[692px] px-6 pt-28 pb-40 text-base leading-[1.65] text-muted">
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

        <div className="mt-16">
          <StickerBoard avatar={profile.avatar} />
        </div>

        <Section title="Today" d={80}>
          <p>
            Currently the first design engineer at <A href="https://link.me">Linkme</A>. On the side I build{" "}
            <A href="https://rareui.com">Rare UI</A>, an open-source library of rare, animated React components.
            Crafting design and iterating until everything feels right.
          </p>
        </Section>

        <Section title="Projects" d={160}>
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

        <Section title="More" d={240}>
          <p>
            You can see more of my work on <A href={socials.x}>X</A> and more of my code on{" "}
            <A href={socials.github}>GitHub</A>.
          </p>
        </Section>
      </main>
      <Dock links={links} timeZone={profile.timeZone} />
    </>
  );
}

function Section({ title, d, children }: { title: string; d: number; children: ReactNode }) {
  return (
    <section className="rise mt-28" style={delay(d)}>
      <h2 className="mb-5 leading-6 font-medium text-fg">{title}</h2>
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
