'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type FocusEvent } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '@/data/projects';
import { EASE } from '@/lib/motion';
import { useReducedMotionSafe } from '@/lib/useReducedMotionSafe';
import { TechStack } from './TechStack';

const total = String(projects.length).padStart(2, '0');

function Card({ p, i, variant = 'stack' }: { p: Project; i: number; variant?: 'rail' | 'stack' }) {
  const rail = variant === 'rail';
  return (
    <Link
      href={`/work/${p.slug}`}
      className="glass glass-work group relative flex h-full w-full flex-col overflow-hidden hover:text-paper"
    >
      <div
        className={
          rail
            ? 'relative min-h-[10.5rem] flex-1 overflow-hidden bg-paper-2'
            : 'relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-paper-2'
        }
      >
        <Image
          src={p.image}
          alt={p.imageAlt}
          fill
          priority={i < 2}
          sizes={rail ? '(min-width: 900px) 544px, 100vw' : '(min-width: 768px) 50vw, 100vw'}
          className="object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
      </div>
      <div className={`relative flex flex-col justify-between gap-5 p-6 md:p-8 ${rail ? 'shrink-0' : 'flex-1'}`}>
        <div className="label flex items-center justify-between gap-4">
          <span className="text-brass-deep group-hover:text-brass-lt">
            {p.number} / {total}
          </span>
          <span className="opacity-60">{p.category}</span>
        </div>
        <div>
          <p className="label mb-2 opacity-60">{p.type}</p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] leading-[0.98]">{p.name}</h2>
          <p className="mt-3 line-clamp-2 max-w-md opacity-75">{p.summary}</p>
          {p.stack.length > 0 ? (
            <TechStack
              stack={p.stack}
              showLabels={false}
              className="mt-4 gap-x-3.5 gap-y-2 opacity-75"
              iconClassName="h-[1.05rem] w-[1.05rem]"
            />
          ) : (
            <p className="label mt-4 opacity-60">Concept stage · stack open</p>
          )}
          <div className="label mt-5 flex items-center justify-between border-t border-current/20 pt-4">
            <span className="text-brass-deep group-hover:text-brass-lt">{p.status}</span>
            <span className="inline-flex items-center gap-2">
              Explore{' '}
              <ArrowUpRight
                size={14}
                className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </div>
      </div>
      <span className="sr-only">Project {i + 1}</span>
    </Link>
  );
}

const WIDE = '(min-width: 900px)';

function subscribeWide(callback: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}

export function WorkRail() {
  const reduce = useReducedMotionSafe();
  const wide = useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );

  // Narrow screens and reduced motion: a plain vertical list.
  if (!wide || reduce) {
    return (
      <div className="wrap grid gap-5 pb-24 md:grid-cols-2">
        {projects.map((p, i) => (
          <div key={p.slug} className="h-full">
            <Card p={p} i={i} />
          </div>
        ))}
      </div>
    );
  }

  return <Rail />;
}

/**
 * Kept separate from WorkRail so `useScroll` mounts together with its target:
 * it does not retry if the target ref is still empty when its effects run.
 */
function Rail() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [max, setMax] = useState(0);
  const [vh, setVh] = useState(0);
  const [count, setCount] = useState(1);

  const measure = useCallback(() => {
    setVh(window.innerHeight);
    if (track.current) setMax(Math.max(0, track.current.scrollWidth - window.innerWidth));
  }, []);

  // The rail's scroll distance depends on both the viewport and the track's
  // content, so re-measure on viewport resizes, on content resizes (URL bar
  // collapse, orientation change, content edits) and once fonts have swapped in.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- measuring the DOM is this effect's job; the values drive layout.
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    if (observer && track.current) observer.observe(track.current);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -max]);
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  useMotionValueEvent(scrollYProgress, 'change', (v) =>
    setCount(Math.min(projects.length, Math.floor(v * projects.length) + 1)),
  );

  // The rail moves with the page, so bring a keyboard-focused card into view by
  // scrolling the page to the point where that card is centred.
  const revealFocused = (e: FocusEvent<HTMLDivElement>) => {
    const el = section.current;
    if (!el || !max || !e.target.matches(':focus-visible')) return;
    const card = e.currentTarget;
    const centred = card.offsetLeft + card.offsetWidth / 2 - window.innerWidth / 2;
    const progress = Math.max(0, Math.min(1, centred / max));
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + progress * (el.offsetHeight - window.innerHeight), behavior: 'instant' });
  };

  return (
    <div ref={section} style={{ height: vh ? `${100 + (max / vh) * 100}vh` : '100vh' }} className="relative">
      {/* clip, not hidden: a hidden box can still be scrolled sideways by the browser on focus */}
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-clip pt-[72px]">
        <motion.div ref={track} style={{ x }} className="flex w-max gap-6 pl-[var(--gutter)] pr-[var(--gutter)]">
          {projects.map((p, i) => (
            <motion.div
              key={p.slug}
              className="h-[min(41rem,74vh)] w-[min(34rem,44vw)] shrink-0"
              onFocus={revealFocused}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.07 }}
            >
              <Card p={p} i={i} variant="rail" />
            </motion.div>
          ))}
        </motion.div>
        <div className="wrap label mt-10 flex items-center gap-6">
          <span className="tabular-nums">
            {String(count).padStart(2, '0')} / {total}
          </span>
          <div className="relative h-px flex-1 bg-[var(--hair)]">
            <motion.div className="absolute inset-y-0 left-0 bg-brass" style={{ width: bar, height: 1 }} />
          </div>
          <span className="opacity-60">Scroll</span>
        </div>
      </div>
    </div>
  );
}
