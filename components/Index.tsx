'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { EASE, fadeUp, viewOnce } from '@/lib/motion';
import { Lines, Reveal } from './Reveal';
import { GhostNumber, SectionHead } from './SectionHead';

export function Index() {
  const [hover, setHover] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.4 });
  const active = projects.find((p) => p.slug === hover);

  return (
    <section
      id="work"
      className="relative overflow-hidden"
      style={{ paddingBlock: 'var(--section)' }}
      onMouseMove={(e) => {
        x.set(e.clientX + 28);
        y.set(e.clientY - 120);
      }}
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

        <ul className="mt-20 border-t border-[var(--hair)]" onMouseLeave={() => setHover(null)}>
          {projects.map((p, i) => (
            <motion.li
              key={p.slug}
              variants={fadeUp}
              custom={i * 0.4}
              initial="hidden"
              whileInView="show"
              viewport={viewOnce}
              className="relative border-b border-[var(--hair)]"
              onMouseEnter={() => setHover(p.slug)}
            >
              <Link
                href={`/work/${p.slug}`}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-8 transition-transform duration-500 ease-out hover:translate-x-3 md:grid-cols-[4rem_1fr_14rem_11rem_2rem] md:py-10"
              >
                <span className="label text-brass-deep">{p.number}</span>
                <span className="font-serif text-[clamp(1.9rem,4.4vw,3.8rem)] leading-none">{p.name}</span>
                <span className="label col-start-2 opacity-60 md:col-start-auto">{p.type}</span>
                <span className="label hidden opacity-60 md:block">{p.status}</span>
                <ArrowUpRight
                  size={22}
                  className="col-start-3 row-start-1 justify-self-end transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:col-start-auto md:row-start-auto"
                />
              </Link>
              <motion.span
                aria-hidden
                className="absolute -bottom-px left-0 h-px w-full origin-left bg-brass"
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
        {active && (
          <motion.div
            key={active.slug}
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[260px] w-[200px] flex-col justify-between bg-ink p-6 text-paper shadow-2xl md:flex"
            style={{ x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.3 } }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <span className="label text-brass-lt">{active.number} / 06</span>
            <span className="font-serif text-7xl italic text-brass-lt">{active.initials}</span>
            <span className="label opacity-70">{active.status}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
