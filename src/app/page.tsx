import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Chat } from "@/components/chat";
import { CopyEmail } from "@/components/copy-email";
import { ArrowIcon, GitHubIcon, GlobeIcon, MailIcon, StarIcon, XIcon } from "@/components/icons";
import { LocalTime } from "@/components/local-time";
import { chat, featured, profile, projects, socials } from "@/content";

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
      <div className="dot-grid" aria-hidden />
      <main className="relative mx-auto flex max-w-[592px] flex-col px-4 pt-[100px] pb-16">
        {/* Header */}
        <header className="rise flex flex-col items-center text-center">
          <div className="rounded-full bg-[#2a2a2a] p-1 shadow-[0_8px_30px_rgb(0_0_0/0.45)]">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={80}
              height={80}
              preload
              className="size-20 rounded-full"
            />
          </div>
          <h1 className="mt-3 text-base leading-10 font-semibold">{profile.name}</h1>
          <p className="text-sm leading-[18px] text-muted">{profile.role}</p>
        </header>

        {/* Headline */}
        <p
          className="rise mt-8 text-center text-[29px] leading-[44px] font-semibold tracking-[-0.035em] sm:text-[36px] sm:leading-[52px] [&>span]:block [&>span]:whitespace-nowrap"
          style={delay(80)}
        >
          <span>
            I design <CodeSticker /> and ship
          </span>
          <span>
            software that <ToggleSticker /> works
          </span>
          <span>
            and <CatSticker /> feels right
          </span>
        </p>

        {/* Socials */}
        <nav className="rise mt-8 flex justify-center gap-2" style={delay(160)} aria-label="Social links">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="grid size-[52px] place-items-center rounded-full bg-chip text-soft transition hover:-translate-y-0.5 hover:bg-[#383838] hover:text-fg active:scale-90"
            >
              <Icon className="size-5" />
            </a>
          ))}
        </nav>

        <div className="rise mt-8" style={delay(240)}>
          <CopyEmail email={profile.email} />
        </div>

        {/* Work with me */}
        <Section title="Work with me" link={{ label: "swamii.me", href: socials.website }} d={320}>
          <Chat
            avatar={profile.avatar}
            messages={chat.messages}
            replies={[
              { label: "DM me on X", href: socials.x },
              { label: `Email ${profile.email}`, href: `mailto:${profile.email}` },
            ]}
          />
        </Section>

        {/* Featured */}
        <Section title="Building" link={{ label: "GitHub", href: featured.repo }} d={400}>
          <a
            href={featured.url}
            target="_blank"
            rel="noreferrer"
            className="group relative block overflow-hidden rounded-3xl bg-card p-5 transition hover:bg-[#2a2a2a]"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-accent/25 blur-3xl transition duration-500 group-hover:bg-accent/35"
            />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-[22px] leading-7 font-semibold tracking-[-0.02em]">{featured.name}</p>
                <p className="mt-1 text-[13px] text-muted">{featured.url.replace("https://", "")}</p>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-1 text-[13px] font-semibold text-accent">
                <StarIcon className="size-3.5" />
                {featured.stars}
              </span>
            </div>
            <p className="relative mt-10 max-w-[420px] text-[15px] leading-[22px] text-soft">{featured.description}</p>
            <ArrowIcon className="absolute right-5 bottom-5 size-4 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
          </a>
        </Section>

        {/* Projects */}
        <Section title="Projects" link={{ label: "All repos", href: `${socials.github}?tab=repositories` }} d={480}>
          <ul className="overflow-hidden rounded-3xl bg-card p-1.5">
            {projects.map((p) => (
              <li key={p.name}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-[18px] px-3.5 py-3 transition hover:bg-white/5"
                >
                  <span className="min-w-0">
                    <span className="block text-[15px] leading-[22px] font-semibold">{p.name}</span>
                    <span className="block truncate text-[13px] leading-5 text-muted">{p.description}</span>
                  </span>
                  <ArrowIcon className="size-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <footer className="mt-16 flex items-center justify-center gap-2 border-t border-white/5 pt-6 text-[13px] text-muted">
          <p>
            Designed &amp; built by{" "}
            <a href={socials.x} target="_blank" rel="noreferrer" className="font-medium text-soft hover:text-fg">
              Swami
            </a>
          </p>
          <span aria-hidden>·</span>
          <p>
            <LocalTime timeZone={profile.timeZone} /> in {profile.location}
          </p>
        </footer>
      </main>
    </>
  );
}

function Section({
  title,
  link,
  d,
  children,
}: {
  title: string;
  link: { label: string; href: string };
  d: number;
  children: ReactNode;
}) {
  return (
    <section className="rise mt-14" style={delay(d)}>
      <div className="mb-2 flex items-center justify-between px-1">
        <h2 className="text-[13px] leading-5 font-medium text-muted">{title}</h2>
        <a
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1 py-2 text-[13px] font-medium text-muted transition hover:text-fg"
        >
          {link.label}
          <ArrowIcon className="size-3" />
        </a>
      </div>
      {children}
    </section>
  );
}

/* Stickers: small tilted objects set inline with the headline. */

function CodeSticker() {
  return (
    <span className="sticker" style={{ "--tilt": "-8deg", "--d": "420ms" } as CSSProperties} aria-hidden>
      <span className="grid size-[46px] place-items-center rounded-[13px] border-[2.5px] border-white bg-accent shadow-[0_4px_12px_rgb(0_0_0/0.4)]">
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" className="size-6">
          <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5.5l-3 13" />
        </svg>
      </span>
    </span>
  );
}

function ToggleSticker() {
  return (
    <span className="sticker" style={{ "--tilt": "-4deg", "--d": "560ms" } as CSSProperties} aria-hidden>
      <span
        className="toggle-track flex h-[30px] w-[54px] items-center justify-end rounded-full border-[2.5px] border-white bg-accent p-[3px] shadow-[0_4px_12px_rgb(0_0_0/0.4)]"
        style={{ "--d": "800ms" } as CSSProperties}
      >
        <span className="toggle-knob size-[19px] rounded-full bg-white" style={{ "--d": "800ms" } as CSSProperties} />
      </span>
    </span>
  );
}

function CatSticker() {
  return (
    <span className="sticker" style={{ "--tilt": "8deg", "--d": "700ms" } as CSSProperties} aria-hidden>
      <Image
        src="/cat.png"
        alt=""
        width={46}
        height={46}
        loading="eager"
        className="size-[46px] rounded-full border-[2.5px] border-white object-cover shadow-[0_4px_12px_rgb(0_0_0/0.4)]"
      />
    </span>
  );
}
