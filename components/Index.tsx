'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { EASE, fadeUp, viewOnce } from '@/lib/motion';
import { useReducedMotionSafe } from '@/lib/useReducedMotionSafe';
import { Lines, Reveal } from './Reveal';
import { GhostNumber, SectionHead } from './SectionHead';
import { TechStack } from './TechStack';

const total = String(projects.length).padStart(2, '0');
const PREVIEW_GAP = 10;
const PREVIEW_EDGE = 12;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function Index() {
  const reduce = useReducedMotionSafe();
  const [hover, setHover] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 700, damping: 44, mass: 0.28 });
  const sy = useSpring(y, { stiffness: 700, damping: 44, mass: 0.28 });
  const active = projects.find((p) => p.slug === hover);

  // The preview is fixed to the viewport, so scrolling would leave it stranded far
  // from the pointer. Dismiss it whenever the page moves; the next pointer move over
  // a row brings it back next to the cursor.
  useEffect(() => {
    if (!hover) return;
    const dismiss = () => setHover(null);
    window.addEventListener('scroll', dismiss, { passive: true });
    window.addEventListener('resize', dismiss);
    return () => {
      window.removeEventListener('scroll', dismiss);
      window.removeEventListener('resize', dismiss);
    };
  }, [hover]);

  // Hug the pointer: preview sits just below-right of the cursor, flipping to the
  // other side of it when that would cross a viewport edge, so it never drifts away.
  const follow = (e: MouseEvent<HTMLElement>) => {
    const w = previewRef.current?.offsetWidth ?? 264;
    const h = previewRef.current?.offsetHeight ?? 296;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let px = e.clientX + PREVIEW_GAP;
    if (px + w > vw - PREVIEW_EDGE) px = e.clientX - w - PREVIEW_GAP;

    let py = e.clientY + PREVIEW_GAP;
    if (py + h > vh - PREVIEW_EDGE) py = e.clientY - h - PREVIEW_GAP;

    x.set(clamp(px, PREVIEW_EDGE, Math.max(PREVIEW_EDGE, vw - w - PREVIEW_EDGE)));
    y.set(clamp(py, PREVIEW_EDGE, Math.max(PREVIEW_EDGE, vh - h - PREVIEW_EDGE)));
  };

  return (
    <section
      id="work"
      className="relative overflow-hidden"
      style={{ paddingBlock: 'var(--section)' }}
      onMouseMove={follow}
    >
      <div className="wrap relative">
        <SectionHead n="02" title="Selected work" note="Things taking shape" />
        <GhostNumber n="02" className="right-0 top-16 hidden lg:block" />
        <div className="mt-20 grid gap-8 lg:grid-cols-12">
          <Lines className="display h-section lg:col-span-6" lines={['Curiosity,', <em key="e">made tangible.</em>]} />
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="text-mute">
              Ventures, experiments and ideas at different stages. Each one is a chance to solve a real problem, learn
              something new and make the next version better.
            </p>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-3" onMouseLeave={() => setHover(null)}>
          {projects.map((p, i) => (
            <motion.li
              key={p.slug}
              variants={fadeUp}
              custom={i * 0.4}
              initial="hidden"
              whileInView="show"
              viewport={viewOnce}
              className="glass glass-hover relative overflow-hidden"
              onMouseEnter={(e) => {
                follow(e);
                setHover(p.slug);
              }}
            >
              <Link
                href={`/work/${p.slug}`}
                className="group grid grid-cols-[1.6rem_4.25rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-4 py-5 transition-transform duration-500 ease-out hover:translate-x-1.5 md:grid-cols-[2.5rem_7rem_minmax(0,1fr)_auto] md:gap-x-5 md:px-5 md:py-6 lg:grid-cols-[3rem_9rem_minmax(0,1fr)_12.5rem_10rem_1.5rem] lg:gap-x-6 xl:grid-cols-[3rem_9rem_minmax(0,1fr)_14.5rem_10.5rem_1.5rem]"
              >
                <span className="label self-start pt-1 text-brass-deep md:self-center md:pt-0">{p.number}</span>
                <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-white/55 bg-paper-2">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 144px, (min-width: 768px) 112px, 68px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                </span>
                <span className="min-w-0 font-serif text-[clamp(1.6rem,4.2vw,3.6rem)] leading-[0.95]">{p.name}</span>
                <span className="label col-start-3 row-start-2 opacity-60 lg:col-start-4 lg:row-start-1 lg:opacity-70 xl:whitespace-nowrap">
                  {p.type}
                </span>
                <span className="label hidden opacity-60 lg:col-start-5 lg:row-start-1 lg:block">{p.status}</span>
                <ArrowUpRight
                  size={22}
                  className="col-start-4 row-start-1 justify-self-end transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 lg:col-start-6"
                />
              </Link>
              <motion.span
                aria-hidden
                className="absolute bottom-0 left-0 h-px w-full origin-left bg-brass"
                initial={false}
                animate={{ scaleX: hover === p.slug ? 1 : 0 }}
                transition={{ duration: hover === p.slug ? 0.7 : 0.3, ease: EASE }}
              />
            </motion.li>
          ))}
        </ul>

        <Reveal className="label mt-12 flex items-center justify-between gap-6">
          <span className="opacity-60">Still evolving. The process is part of the story.</span>
          <Link href="/work" className="u-link inline-flex items-center gap-2 py-1">
            View the full index <ArrowUpRight size={14} />
          </Link>
        </Reveal>
      </div>

      <AnimatePresence>
        {active && !reduce && (
          <motion.div
            key={active.slug}
            ref={previewRef}
            aria-hidden
            className="glass-dark glass-dark-solid pointer-events-none fixed left-0 top-0 z-40 hidden w-[264px] overflow-hidden text-paper md:block"
            style={{ x: sx, y: sy, position: 'fixed', left: 0, top: 0 }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.3 } }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image src={active.image} alt="" fill sizes="264px" className="object-cover object-top" />
            </div>
            <div className="p-5">
              <div className="label flex items-center justify-between gap-3">
                <span className="text-brass-lt">
                  {active.number} / {total}
                </span>
                <span className="opacity-60">{active.category}</span>
              </div>
              <p className="mt-3 font-serif text-[1.7rem] italic leading-none text-brass-lt">{active.name}</p>
              {active.stack.length > 0 ? (
                <TechStack
                  stack={active.stack}
                  showLabels={false}
                  className="mt-4 gap-x-3 gap-y-2 opacity-90"
                  iconClassName="h-[1.05rem] w-[1.05rem]"
                />
              ) : (
                <p className="label mt-4 opacity-60">Concept on paper</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
