import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import { site } from '@/data/projects';
import { Lines, Reveal } from './Reveal';
import { SectionHead } from './SectionHead';
import { Logo } from './Logo';

const phrase = 'Have something in mind?';

export function Contact() {
  const primary = site.socials[0];
  const rest = site.socials.slice(1);
  return (
    <>
      <section
        id="contact"
        aria-label="Contact"
        className="on-dark relative overflow-hidden bg-ink text-paper"
        style={{ paddingTop: 'var(--section)' }}
      >
        <div className="wrap">
          <SectionHead n="05" title="The next conversation" note="Lagos · working everywhere" />
        </div>

        <div className="marquee mt-16 overflow-hidden border-y border-[var(--hair-dark)] py-8" aria-hidden>
          <div className="marquee-track font-serif text-[clamp(3.5rem,10vw,9rem)] leading-none">
            {[0, 1].map((k) => (
              <span key={k} className="flex shrink-0 items-center gap-12 pr-12">
                {[0, 1, 2].map((j) => (
                  <span key={j} className="flex items-center gap-12">
                    <span className={j % 2 ? 'italic text-brass-lt' : ''}>{phrase}</span>
                    <span className="text-brass">✦</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <div className="wrap pb-24">
          <div className="glass-dark grid gap-12 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="label mb-6 text-brass-lt">Good things start with a conversation</p>
              </Reveal>
              <Lines className="display h-section" lines={['Have something', <em key="e">in mind?</em>]} />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <Reveal>
                <p className="opacity-75">
                  A thoughtful introduction, a property conversation, a collaboration or simply an interesting idea. My
                  inbox is open through the channels below.
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="u-link mt-8 inline-block font-serif text-[clamp(1.6rem,3.4vw,2.4rem)] italic text-brass-lt"
                >
                  {site.email}
                </a>
              </Reveal>
              <Reveal index={1} className="label mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a href={`mailto:${site.email}`} className="btn">
                  Email me <ArrowUpRight size={16} />
                </a>
                <a href={site.cv} download={site.cvFilename} className="btn">
                  Download CV <Download size={15} />
                </a>
                <a
                  href={primary.href}
                  target="_blank"
                  rel="noreferrer"
                  className="u-link inline-flex items-center gap-2 py-1"
                >
                  {primary.label} <ArrowUpRight size={13} />
                </a>
                {rest.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="u-link inline-flex items-center gap-2 py-1"
                  >
                    {s.label} <ArrowUpRight size={13} />
                  </a>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--hair-dark)] bg-ink text-paper">
        <div className="wrap label flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-7 opacity-70">
          <Link href="/" aria-label="Jafar Olawale, home">
            <Logo tone="light" animate={false} className="h-8 w-auto" />
          </Link>
          <span>Built with curiosity &amp; intention.</span>
          <Link
            href="/#top"
            className="u-link -my-1.5 inline-flex items-center py-1.5"
            style={{ backgroundPosition: '0 calc(100% - 6px)' }}
          >
            Back to top ↑
          </Link>
          <span>© {new Date().getFullYear()} Jafar Olawale</span>
        </div>
      </footer>
    </>
  );
}
