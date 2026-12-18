import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getProject, projects, site, type CaseScreen, type Project, type Snapshot } from '@/data/projects';
import { Nav } from '@/components/Nav';
import { Contact } from '@/components/Contact';
import { Lines, Reveal } from '@/components/Reveal';
import { TechStack } from '@/components/TechStack';
import { TECH } from '@/components/TechIcon';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: 'Project not found', robots: { index: false, follow: false } };
  const stack = p.stack.map((k) => TECH[k].label);
  const title = `${p.name} · Jafar Olawale`;
  return {
    title: p.name,
    description: p.summary,
    keywords: [p.name, 'Jafar Olawale', p.type, p.status, ...p.tags, ...stack],
    authors: [{ name: site.fullName, url: site.url }],
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title,
      description: p.summary,
      url: `/work/${p.slug}`,
      siteName: site.name,
      locale: 'en_NG',
      type: 'website',
      images: [{ url: `/img/og/${p.slug}.jpg`, width: 1200, height: 750, alt: p.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: p.summary,
      images: [`/img/og/${p.slug}.jpg`],
    },
  };
}

function projectJsonLd(p: Project) {
  const url = `${site.url}/work/${p.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}/#project`,
        name: p.name,
        description: p.summary,
        url,
        image: `${site.url}${p.image}`,
        genre: p.type,
        creativeWorkStatus: p.status,
        keywords: [...p.tags, ...p.stack.map((k) => TECH[k].label)].join(', '),
        author: { '@type': 'Person', '@id': `${site.url}/#person`, name: site.name, url: site.url },
        creator: { '@id': `${site.url}/#person` },
        isPartOf: { '@id': `${site.url}/#website` },
        ...(p.link ? { sameAs: [p.link] } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}/#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Jafar Olawale', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Work', item: `${site.url}/work` },
          { '@type': 'ListItem', position: 3, name: p.name, item: url },
        ],
      },
    ],
  };
}

type Section = {
  title: string;
  /** Wide sections run across all 12 columns; the lead (heading + intro) sits beside the label. */
  wide?: boolean;
  lead?: React.ReactNode;
  content: React.ReactNode;
};

function CaseScreens({ screens }: { screens: CaseScreen[] }) {
  const wide = screens.filter((s) => s.format === 'wide');
  const phones = screens.filter((s) => s.format === 'phone');
  return (
    <div>
      {wide.map((s) => (
        <figure key={s.src} className={phones.length ? 'mb-14' : undefined}>
          <div className="glass-frame glass-frame-sm">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-white/40 bg-paper-2">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(min-width: 1440px) 1264px, 92vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          <figcaption className="mt-4 grid gap-x-6 gap-y-2 md:grid-cols-12">
            <span className="label text-brass-deep md:col-span-3">
              Fig. {s.figure} <span className="mx-1 opacity-40">·</span> {s.label}
            </span>
            <p className="text-[0.95rem] leading-relaxed text-mute md:col-span-8">{s.caption}</p>
          </figcaption>
        </figure>
      ))}
      {phones.length > 0 && (
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-3">
          {phones.map((s) => (
            <figure key={s.src} className="mx-auto w-full max-w-[19rem]">
              <div className="glass-frame glass-frame-sm">
                <div
                  className="relative w-full overflow-hidden rounded-[14px] border border-white/40 bg-paper-2"
                  style={{ aspectRatio: `${s.width} / ${s.height}` }}
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 640px) 304px, 90vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-5">
                <span className="label block text-brass-deep">
                  Fig. {s.figure} <span className="mx-1 opacity-40">·</span> {s.label}
                </span>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-mute">{s.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

function SnapshotProof({ snapshot }: { snapshot: Snapshot }) {
  return (
    <div>
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {snapshot.facts.map((f) => (
          <div key={f.label} className="glass glass-hover p-5">
            <dt className="font-serif text-[2.3rem] leading-none text-brass-deep">{f.value}</dt>
            <dd className="mt-2.5 text-[0.92rem] leading-relaxed text-mute">{f.label}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-14">
        <CaseScreens screens={snapshot.screens} />
      </div>
      {snapshot.note && (
        <p className="mt-10 max-w-3xl text-[0.95rem] leading-relaxed text-mute">{snapshot.note}</p>
      )}
    </div>
  );
}

function buildSections(p: Project): Section[] {
  const cs = p.caseStudy;
  const sections: Section[] = [];

  sections.push({
    title: 'Context',
    content: (
      <>
        <h2 className="font-serif text-4xl leading-tight">Why this exists.</h2>
        <p className="mt-5 text-mute">{p.context}</p>
        {cs && (
          <p className="mt-8 border-l-2 border-brass pl-5 font-serif text-[1.55rem] italic leading-snug text-brass-deep">
            “{cs.principle}”
          </p>
        )}
      </>
    ),
  });

  if (p.snapshot) {
    sections.push({
      title: 'On the platform',
      wide: true,
      lead: (
        <>
          <h2 className="font-serif text-4xl leading-tight">{p.snapshot.title}</h2>
          <p className="mt-5 max-w-2xl text-mute">{p.snapshot.intro}</p>
        </>
      ),
      content: <SnapshotProof snapshot={p.snapshot} />,
    });
  }

  if (p.exploration) {
    sections.push({
      title: 'What I’m testing',
      content: (
        <>
          <h2 className="font-serif text-4xl leading-tight">{p.exploration.heading}</h2>
          <p className="mt-5 text-mute">{p.exploration.intro}</p>
          <dl className="mt-8 divide-y divide-current/10 border-y border-current/10">
            {p.exploration.points.map((pt) => (
              <div key={pt.title} className="py-5">
                <dt className="font-serif text-[1.35rem] leading-snug">{pt.title}</dt>
                <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-mute">{pt.body}</dd>
              </div>
            ))}
          </dl>
        </>
      ),
    });
  }

  if (cs) {
    sections.push({
      title: 'How it works',
      wide: true,
      lead: (
        <>
          <h2 className="font-serif text-4xl leading-tight">{cs.flow.title}</h2>
          <p className="mt-5 max-w-2xl text-mute">{cs.flow.intro}</p>
        </>
      ),
      content: (
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cs.flow.steps.map((s, k) => (
            <li key={s.title} className="glass glass-hover relative p-6">
              <span className="label text-brass-deep">{String(k + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-serif text-[1.45rem] leading-[1.15]">{s.title}</h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-mute">{s.body}</p>
            </li>
          ))}
        </ol>
      ),
    });

    sections.push({
      title: 'Screens',
      wide: true,
      lead: (
        <>
          <h2 className="font-serif text-4xl leading-tight">{cs.screens.title}</h2>
          <p className="mt-5 max-w-2xl text-mute">{cs.screens.intro}</p>
        </>
      ),
      content: <CaseScreens screens={cs.screens.items} />,
    });
  }

  sections.push({
    title: 'Areas of work',
    content: (
      <>
        <h2 className="font-serif text-4xl leading-tight">What I&rsquo;m working on.</h2>
        <ul className="mt-6 divide-y divide-current/10 border-y border-current/10">
          {p.work.map((w) => (
            <li key={w} className="flex gap-4 py-4 text-mute">
              <span className="mt-[0.7em] h-px w-5 shrink-0 bg-brass" />
              {w}
            </li>
          ))}
        </ul>
      </>
    ),
  });

  if (cs) {
    sections.push({
      title: 'Built to hold',
      wide: true,
      lead: (
        <>
          <h2 className="font-serif text-4xl leading-tight">{cs.guarantees.title}</h2>
          <p className="mt-5 max-w-2xl text-mute">{cs.guarantees.intro}</p>
        </>
      ),
      content: (
        <ul className="grid gap-3 md:grid-cols-2">
          {cs.guarantees.items.map((g, k) => (
            <li key={g.rule} className="glass glass-hover flex gap-5 p-6">
              <span className="label mt-1 shrink-0 text-brass-deep">{String(k + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-serif text-[1.35rem] leading-snug">{g.rule}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-mute">{g.how}</p>
              </div>
            </li>
          ))}
        </ul>
      ),
    });
  }

  sections.push({
    title: 'Current stage',
    content: (
      <>
        <h2 className="font-serif text-4xl leading-tight">{p.stage}.</h2>
        <p className="mt-5 text-mute">{p.next}</p>
        {cs && <p className="mt-5 text-[0.95rem] leading-relaxed text-mute">{cs.note}</p>}
      </>
    ),
  });

  return sections;
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const host = p.link ? p.link.replace(/^https?:\/\//, '') : null;
  const sections = buildSections(p);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(p)) }}
      />
      <Nav />
      <main id="main" tabIndex={-1}>
        <header className="wrap pt-[calc(72px+clamp(40px,8vh,96px))]">
          <Link href="/work" className="label u-link inline-flex items-center gap-2 py-1">
            <ArrowLeft size={14} /> All projects
          </Link>
          <p className="label mb-6 mt-12 text-brass-deep">
            {p.number} <span className="mx-2 opacity-40">/</span> {p.type}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Lines as="h1" animateOnMount className="display h-hero" lines={[p.name]} />
            <span className="glass-chip glass-chip-sm label text-brass-deep">{p.status}</span>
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
                <span key={t} className="glass-chip glass-chip-sm label opacity-80">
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
            <div className="glass-frame">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-white/40 bg-paper-2">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1440px) 1264px, 92vw"
                  className="object-cover object-top"
                />
              </div>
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
          {sections.map((s, k) => (
            <Reveal key={s.title} index={k} className="border-b border-[var(--hair)] py-14">
              {s.wide ? (
                <>
                  <div className="grid gap-6 lg:grid-cols-12">
                    <span className="label lg:col-span-3">
                      <span className="text-brass-deep">{String(k + 1).padStart(2, '0')}</span>{' '}
                      <span className="mx-2 opacity-40">/</span> {s.title}
                    </span>
                    <div className="lg:col-span-9">{s.lead}</div>
                  </div>
                  <div className="mt-12">{s.content}</div>
                </>
              ) : (
                <div className="grid gap-6 lg:grid-cols-12">
                  <span className="label lg:col-span-3">
                    <span className="text-brass-deep">{String(k + 1).padStart(2, '0')}</span>{' '}
                    <span className="mx-2 opacity-40">/</span> {s.title}
                  </span>
                  <div className="glass p-6 sm:p-8 lg:col-span-7">{s.content}</div>
                </div>
              )}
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
