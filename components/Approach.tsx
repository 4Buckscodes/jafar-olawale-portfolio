import { Lines, Reveal } from './Reveal';
import { GhostNumber, SectionHead } from './SectionHead';

const principles = [
  ['01', 'Start with people', 'Understand the real need before reaching for a solution.'],
  ['02', 'Make it useful', 'Clarity, craft and function matter more than noise.'],
  ['03', 'Keep getting better', 'Build, learn, listen, refine. Repeat.'],
];

export function Approach() {
  return (
    <section id="approach" className="relative overflow-hidden" style={{ paddingBlock: 'var(--section)' }}>
      <div className="wrap relative">
        <SectionHead n="04" title="The approach" note="How I like to work" />
        <GhostNumber n="04" className="right-0 top-16 hidden lg:block" />
        <div className="mt-20 grid gap-8 lg:grid-cols-12">
          <Lines className="display h-section lg:col-span-6" lines={['Less noise.', <em key="e">More meaning.</em>]} />
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="text-mute">
              Good work is not just what you make. It&rsquo;s how carefully you think, how well you listen and what you
              leave better than you found it.
            </p>
          </Reveal>
        </div>
        <div className="mt-20 grid gap-3 md:grid-cols-3">
          {principles.map(([n, t, d], i) => (
            <Reveal as="article" index={i} key={n} className="glass glass-hover p-7 md:p-9">
              <span className="font-serif text-6xl italic text-brass-deep">{n}</span>
              <h3 className="mt-6 font-serif text-3xl">{t}</h3>
              <p className="mt-3 text-mute">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
