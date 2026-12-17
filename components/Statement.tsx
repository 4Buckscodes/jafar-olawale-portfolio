import { Download } from 'lucide-react';
import { site } from '@/data/projects';
import { Lines, Reveal } from './Reveal';
import { GhostNumber, SectionHead } from './SectionHead';

const disciplines = [
  ['01', 'Business', 'Ventures & operations'],
  ['02', 'Property', 'People & places'],
  ['03', 'Technology', 'Products & systems'],
  ['04', 'Data', 'Insight & learning'],
];

export function Statement() {
  return (
    <section id="about" className="relative overflow-hidden" style={{ paddingBlock: 'var(--section)' }}>
      <div className="wrap relative">
        <SectionHead n="01" title="A little about me" note="The person behind the projects" />
        <GhostNumber n="01" className="right-0 top-16 hidden lg:block" />
        <div className="mt-20 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="label mb-6 text-brass-deep">A multidisciplinary mind</p>
            </Reveal>
            <Lines className="display h-section" lines={['One curiosity.', <em key="e">Many directions.</em>]} />
          </div>
          <div className="space-y-6 lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="font-serif text-[1.7rem] leading-snug">
                I&rsquo;m interested in the space between a good idea and something that genuinely makes life better.
              </p>
            </Reveal>
            <Reveal index={1}>
              <p className="text-mute">
                My work spans real estate, entrepreneurship, marketing and digital products. I&rsquo;m also studying
                Data Science at the University of Lagos, building the analytical and technical skills to ask better
                questions and make better decisions.
              </p>
            </Reveal>
            <Reveal index={2}>
              <p className="text-mute">
                I don&rsquo;t believe curiosity needs to fit neatly inside one job title. I believe it should lead
                somewhere useful.
              </p>
            </Reveal>
            <Reveal index={3} className="flex flex-col items-start gap-2 pt-4">
              <p className="label">
                Jafar Olawale <span className="mx-2 text-brass-deep">/</span>
                <span className="opacity-60">Real estate · Business · Technology</span>
              </p>
              <a
                href={site.cv}
                download={site.cvFilename}
                className="label u-link inline-flex items-center gap-2 py-1 text-brass-deep"
              >
                Download CV <Download size={13} />
              </a>
            </Reveal>
          </div>
        </div>

        <ul className="mt-24 grid border-t border-[var(--hair)] sm:grid-cols-2 lg:grid-cols-4">
          {disciplines.map(([n, t, s], i) => (
            <Reveal as="li" index={i} key={n} className="border-b border-[var(--hair)] py-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <span className="label text-brass-deep">{n}</span>
              <strong className="mt-5 block font-serif text-4xl font-normal">{t}</strong>
              <small className="label mt-2 block opacity-60">{s}</small>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
