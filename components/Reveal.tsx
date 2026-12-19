'use client';

import { motion } from 'framer-motion';
import { fadeUp, lineReveal, viewOnce } from '@/lib/motion';

export function Reveal({
  children,
  index = 0,
  className,
  as = 'div',
}: {
  children: React.ReactNode;
  index?: number;
  className?: string;
  as?: 'div' | 'p' | 'li' | 'article';
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={fadeUp} custom={index} initial="hidden" whileInView="show" viewport={viewOnce}>
      {children}
    </Tag>
  );
}

/**
 * Headline revealed line by line behind a mask. Each entry in `lines` is one
 * visual line. `delay` is a number of seconds added before the per-line
 * 0.06s stagger (not a line index).
 */
export function Lines({
  lines,
  className,
  as = 'h2',
  animateOnMount = false,
  delay = 0,
  play = true,
}: {
  lines: React.ReactNode[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  animateOnMount?: boolean;
  /** Seconds to wait before the first line starts revealing. */
  delay?: number;
  play?: boolean;
}) {
  const Tag = motion[as];
  const trigger = animateOnMount ? { animate: play ? 'show' : 'hidden' } : { whileInView: 'show', viewport: viewOnce };
  return (
    <Tag className={className} initial="hidden" {...trigger} aria-label={undefined}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span className="block" variants={lineReveal} custom={delay + i * 0.06}>
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
