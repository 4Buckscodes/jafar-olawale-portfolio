import { Lines, Reveal } from './Reveal';
import { GhostNumber, SectionHead } from './SectionHead';

const items = [
  [
    '01 / Business',
    'Building ventures with real-world value.',
    'Building Kautions for fairer caution deposits and operating HAMLET, a live shortlet marketplace connecting guests with verified Lagos stays.',
  ],
  [
    '02 / Technology',
    'Getting closer to the tools.',
    'Exploring software development, APIs, AI workflows and thoughtful digital experiences.',
  ],
  [
    '03 / Learning',
    'Strengthening the analytical side.',
    'Studying Data Science at the University of Lagos, with a focus on statistics and programming.',
  ],
  [
    '04 / Property',
    'Making property decisions clearer.',
    'Growing Abundance Abodes through verified listings, practical guides and client-first brokerage.',
  ],
];

export function Now() {
  return (
    <section
      id="now"
      className="on-dark relative overflow-hidden bg-ink text-paper"
      style={{ paddingBlock: 'var(--section)' }}
    >
      <div className="wrap relative">
        <SectionHead n="03" title="Right now" note="The current chapter" />
        <GhostNumber n="03" className="right-0 top-16 hidden lg:block" />
        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label mb-6 text-brass-lt">In progress</p>
            </Reveal>
            <Lines className="display h-section" lines={['Always', <em key="e">becoming.</em>]} />
            <Reveal index={2}>
              <p className="mt-8 max-w-sm opacity-70">A few things have my attention at the moment.</p>
            </Reveal>
          </div>
          <ul className="grid gap-3 lg:col-span-7">
            {items.map(([k, h, p], i) => (
              <Reveal as="li" index={i} key={k} className="glass-dark grid gap-3 p-6 sm:grid-cols-[9rem_1fr] sm:p-7">
                <span className="label text-brass-lt">{k}</span>
                <div>
                  <h3 className="font-serif text-[1.9rem] leading-tight">{h}</h3>
                  <p className="mt-3 opacity-70">{p}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
