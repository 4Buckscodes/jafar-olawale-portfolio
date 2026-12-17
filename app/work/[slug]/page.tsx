import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getProject, projects } from '@/data/projects';
import { Nav } from '@/components/Nav';
import { Contact } from '@/components/Contact';
import { Lines, Reveal } from '@/components/Reveal';
import { TechStack } from '@/components/TechStack';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: 'Project not found' };
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: `${p.name} · Jafar Olawale`,
      description: p.summary,
      url: `/work/${p.slug}`,
      images: [{ url: p.image, width: 1600, height: 1000, alt: p.imageAlt }],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const host = p.link ? p.link.replace(/^https?:\/\//, '') : null;

  const sections: [string, string, React.ReactNode][] = [
    ['01', 'Context', <><h2 className="font-serif text-4xl leading-tight">Why this exists.</h2><p className="mt-5 text-mute">{p.context}</p></>],
    [
      '02',
      'Areas of work',
      <>
        <h2 className="font-serif text-4xl leading-tight">What I&rsquo;m working on.</h2>
        <ul className="mt-6 divide-y divide-[var(--hair)] border-y border-[var(--hair)]">
          {p.work.map((w) => (
            <li key={w} className="flex gap-4 py-4 text-mute">
              <span className="mt-[0.7em] h-px w-5 shrink-0 bg-brass" />
              {w}
            </li>
          ))}
        </ul>
      </>,
    ],
    ['03', 'Current stage', <><h2 className="font-serif text-4xl leading-tight">{p.stage}.</h2><p className="mt-5 text-mute">{p.next}</p></>],
  ];

  return (
    <>
      <Nav />
      <main id="main">
        <header className="wrap pt-[calc(72px+clamp(40px,8vh,96px))]">
          <Link href="/work" className="label u-link inline-flex items-center gap-2 py-1">
            <ArrowLeft size={14} /> All projects
          </Link>
          <p className="label mb-6 mt-12 text-brass-deep">
            {p.number} <span className="mx-2 opacity-40">/</span> {p.type}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Lines as="h1" animateOnMount className="display h-hero" lines={[p.name]} />
            <span className="label border border-brass px-4 py-2 text-brass-deep">{p.status}</span>
          </div>
          <Reveal>
            <p className="mt-10 max-w-2xl font-serif text-[1.9rem] leading-snug">{p.summary}</p>
          </Reveal>
          <Reveal
            index={1}
            className="mt-9 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-[var(--hair)] pt-7"
          >
            <div className="flex flex-wrap gap-3">
              {p.tags.map((t) => (
                <span key={t} className="label border border-[var(--hair)] px-3 py-1.5 opacity-80">
                  {t}
                </span>
              ))}
            </div>
            {p.link && p.stack.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="label text-brass-deep">Stack</span>
                <TechStack
                  stack={p.stack}
                  className="gap-x-5 gap-y-2 text-[0.82rem] font-medium"
                  itemClassName="gap-2"
                  iconClassName="h-[1.05rem] w-[1.05rem]"
                />
              </div>
            )}
          </Reveal>
        </header>

        <Reveal className="wrap mt-14 md:mt-16">
          <figure>
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--hair)] bg-paper-2">
              <Image
                src={p.image}
                alt={p.imageAlt}
                fill
                priority
                sizes="(min-width: 1440px) 1264px, 92vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="label mt-4 flex flex-wrap justify-between gap-x-6 gap-y-2 opacity-60">
              <span>
                Fig. {p.number} — {p.name}
              </span>
              <span>{host ?? p.type}</span>
            </figcaption>
          </figure>
        </Reveal>

        <section className="wrap mt-20 border-t border-[var(--hair)]" style={{ paddingBottom: 'var(--section)' }}>
          {sections.map(([n, t, body], k) => (
            <Reveal key={n} index={k} className="grid gap-6 border-b border-[var(--hair)] py-14 lg:grid-cols-12">
              <span className="label lg:col-span-3">
                <span className="text-brass-deep">{n}</span> <span className="mx-2 opacity-40">/</span> {t}
              </span>
              <div className="lg:col-span-7">{body}</div>
            </Reveal>
          ))}
          <Reveal
            index={3}
            className="mt-12 flex flex-col gap-9 lg:flex-row lg:items-center lg:justify-between"
          >
            {p.link ? (
              <a href={p.link} target="_blank" rel="noreferrer" className="btn btn-solid self-start">
                {p.linkLabel ?? `Visit ${p.name}`} <ArrowUpRight size={16} />
              </a>
            ) : (
              <div className="flex flex-col gap-3">
                <span className="label text-brass-deep">Not publicly live yet · Stack</span>
                {p.stack.length > 0 ? (
                  <TechStack
                    stack={p.stack}
                    className="gap-x-6 gap-y-2 text-[0.95rem]"
                    itemClassName="gap-2.5"
                    iconClassName="h-[1.15rem] w-[1.15rem]"
                  />
                ) : (
                  <span className="text-mute">This one is still a concept on paper — no stack committed yet.</span>
                )}
              </div>
            )}
            <Link href={`/work/${next.slug}`} className="u-link label inline-flex items-center gap-2 self-start py-1">
              Next: {next.name} <ArrowRight size={14} />
            </Link>
          </Reveal>
        </section>
      </main>
      <Contact />
    </>
  );
}
