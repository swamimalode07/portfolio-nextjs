import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { WorkLogo } from "@/components/work-logo";
import { profile } from "@/content";
import { work } from "@/work";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = work.find((w) => w.slug === slug);
  if (!job) return {};
  return { title: `${job.name} · ${profile.name}`, description: job.intro };
}

export default async function WorkPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const i = work.findIndex((w) => w.slug === slug);
  if (i === -1) notFound();
  const job = work[i];
  const next = work[(i + 1) % work.length];

  return (
    <main className="mx-auto max-w-[692px] px-6 pt-28 pb-40 text-base leading-[1.65] text-muted">
      <div className="rise flex items-center justify-between">
        <Link href="/" className="morph rounded-sm hover:text-fg">
          &lt;- {profile.name}
        </Link>
        <ThemeToggle />
      </div>

      <header className="rise mt-16 flex items-center gap-4" style={delay(60)}>
        <WorkLogo logo={job.logo} className="size-14 rounded-[14px]" />
        <div className="leading-6">
          <h1 className="text-xl leading-7 font-medium text-fg">{job.name}</h1>
          <p>{job.role}</p>
        </div>
      </header>

      <p className="rise mt-8 text-pretty" style={delay(120)}>
        {job.intro}
        {job.url && (
          <>
            {" "}
            <a
              href={job.url}
              target="_blank"
              rel="noreferrer"
              className="whitespace-nowrap text-fg transition-colors hover:text-accent"
            >
              Visit {new URL(job.url).hostname.replace("www.", "")}
            </a>
          </>
        )}
      </p>

      {job.shot && (
        <div className="rise mt-12" style={delay(180)}>
          <Image
            src={job.shot.src}
            alt={job.shot.alt}
            width={job.shot.width}
            height={job.shot.height}
            sizes="(min-width: 692px) 692px, 100vw"
            preload
            className="h-auto w-full rounded-xl shadow-[0_0_0_1px_var(--line)]"
          />
        </div>
      )}

      <section className="rise mt-16" style={delay(240)}>
        <h2 className="mb-5 leading-6 font-medium text-fg">What I did</h2>
        <dl className="flex flex-col gap-7">
          {job.did.map((d) => (
            <div key={d.title} className="leading-6">
              <dt className="text-fg">{d.title}</dt>
              <dd className="text-pretty">{d.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Link
        href={`/${next.slug}`}
        className="group rise mt-28 flex items-center gap-4 rounded-lg leading-6"
        style={delay(300)}
      >
        <WorkLogo logo={next.logo} className="size-9 rounded-[9px]" />
        <span className="min-w-0">
          <span className="block text-sm leading-5">Next</span>
          <span className="morph block text-fg">{next.name}</span>
        </span>
      </Link>
    </main>
  );
}
