'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { EASE } from '@/lib/motion';
import { useReducedMotionSafe } from '@/lib/useReducedMotionSafe';

function Card({ p, i }: { p: (typeof projects)[number]; i: number }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden border border-[var(--hair)] bg-paper-2 p-8 transition-colors duration-500 hover:bg-ink hover:text-paper md:p-10"
    >
      <div className="label flex items-center justify-between">
        <span className="text-brass-deep group-hover:text-brass-lt">{p.number} / 06</span>
        <span className="opacity-60">{p.category}</span>
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 font-serif text-[14rem] italic leading-none opacity-[0.07] transition-opacity duration-500 group-hover:opacity-20"
      >
        {p.initials}
      </span>
      <div className="relative">
        <p className="label mb-4 opacity-60">{p.type}</p>
        <h2 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98]">{p.name}</h2>
        <p className="mt-5 max-w-md opacity-75">{p.summary}</p>
        <div className="label mt-8 flex items-center justify-between border-t border-current/20 pt-5">
          <span className="text-brass-deep group-hover:text-brass-lt">{p.status}</span>
          <span className="inline-flex items-center gap-2">
            Explore <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
      <span className="sr-only">Project {i + 1}</span>
    </Link>
  );
}

export function WorkRail() {
  const reduce = useReducedMotionSafe();
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [max, setMax] = useState(0);
  const [wide, setWide] = useState(false);
  const [count, setCount] = useState(1);

  useEffect(() => {
    const measure = () => {
      const isWide = window.matchMedia('(min-width: 900px)').matches;
      setWide(isWide);
      if (track.current) setMax(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -max]);
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setCount(Math.min(projects.length, Math.floor(v * projects.length) + 1)));

  // Narrow screens and reduced motion: a plain vertical list.
  if (!wide || reduce) {
    return (
      <div className="wrap grid gap-5 pb-24 md:grid-cols-2">
        {projects.map((p, i) => (
          <div key={p.slug} className="h-[26rem]">
            <Card p={p} i={i} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={section} style={{ height: `${100 + (max / (typeof window === 'undefined' ? 1440 : window.innerHeight)) * 100}vh` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-[72px]">
        <motion.div ref={track} style={{ x }} className="flex w-max gap-6 pl-[var(--gutter)] pr-[var(--gutter)]">
          {projects.map((p, i) => (
            <motion.div
              key={p.slug}
              className="h-[min(30rem,58vh)] w-[min(34rem,44vw)] shrink-0"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.07 }}
            >
              <Card p={p} i={i} />
            </motion.div>
          ))}
        </motion.div>
        <div className="wrap label mt-12 flex items-center gap-6">
          <span className="tabular-nums">{String(count).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
          <div className="relative h-px flex-1 bg-[var(--hair)]">
            <motion.div className="absolute inset-y-0 left-0 bg-brass" style={{ width: bar, height: 1 }} />
          </div>
          <span className="opacity-60">Scroll</span>
        </div>
      </div>
    </div>
  );
}
