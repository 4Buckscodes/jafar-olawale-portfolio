'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { EASE } from '@/lib/motion';
import { Lines } from './Reveal';
import { site } from '@/data/projects';
import { useIntro } from './Intro';

export function Masthead() {
  const { revealed } = useIntro();
  const go = <T extends object>(v: T) => (revealed ? v : {});
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const personY = useTransform(scrollYProgress, [0, 1], ['0%', '7%']);
  const archY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const archScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col pt-[72px]">
      <div className="wrap flex flex-1 flex-col">
        <motion.div
          className="label flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 opacity-70"
          initial={{ opacity: 0 }}
          animate={go({ opacity: 0.7 })}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span>Independent thinker · Builder · Operator</span>
          <span>
            {site.location} <span className="mx-2 text-brass-deep">/</span> {site.coordinates}
          </span>
        </motion.div>
        <motion.div
          aria-hidden
          className="h-px origin-left bg-brass"
          initial={{ scaleX: 0 }}
          animate={go({ scaleX: 1 })}
          transition={{ duration: 1.4, ease: EASE, delay: 0.1 }}
        />

        <div className="grid flex-[1_0_auto] items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <motion.div className="self-center pb-8 pt-12 lg:col-span-7 lg:pb-16" style={{ y: textY }}>
            <motion.p
              className="label mb-8 text-brass-deep"
              initial={{ opacity: 0, y: 16 }}
              animate={go({ opacity: 1, y: 0 })}
              transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            >
              Business &nbsp;/&nbsp; Property &nbsp;/&nbsp; Technology
            </motion.p>
            <Lines
              as="h1"
              animateOnMount
              play={revealed}
              delay={0.4}
              className="display h-hero"
              lines={[
                'Make room',
                <>
                  for <em>what&rsquo;s next.</em>
                </>,
              ]}
            />
            <motion.p
              className="mt-10 max-w-[34rem] text-[1.15rem] text-mute"
              initial={{ opacity: 0, y: 24 }}
              animate={go({ opacity: 1, y: 0 })}
              transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
            >
              I&rsquo;m Jafar Olawale. I build businesses, explore technology and help people make more considered
              property decisions.
            </motion.p>
            <motion.div
              className="label mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
              initial={{ opacity: 0, y: 24 }}
              animate={go({ opacity: 1, y: 0 })}
              transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
            >
              <Link href="/work" className="btn btn-solid">
                Explore my work <ArrowUpRight size={16} />
              </Link>
              <Link href="/#about" className="u-link inline-flex items-center gap-2 py-1">
                Get to know me <ArrowDown size={14} />
              </Link>
            </motion.div>
          </motion.div>

          {/* The portrait sits in an arch behind, and its base dissolves softly into the paper. */}
          <motion.figure
            className="hero-figure relative mx-auto aspect-[3/4] self-end lg:col-span-5 lg:mr-0"
            initial={{ opacity: 0 }}
            animate={go({ opacity: 1 })}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="hero-fade absolute inset-0 overflow-hidden">
              <motion.div
                aria-hidden
                className="absolute inset-x-[7%] bottom-0 h-[84%]"
                style={{ y: archY, scale: archScale, transformOrigin: 'bottom' }}
              >
                <motion.div
                  className="hero-arch absolute inset-0 rounded-t-[999px]"
                  initial={{ clipPath: 'inset(100% 0 0 0)' }}
                  animate={go({ clipPath: 'inset(0% 0 0 0)' })}
                  transition={{ duration: 1.3, ease: EASE, delay: 0.25 }}
                />
                <motion.div
                  className="absolute -inset-3 rounded-t-[999px] border border-b-0 border-brass"
                  initial={{ opacity: 0, y: 24 }}
                  animate={go({ opacity: 1, y: 0 })}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.55 }}
                />
              </motion.div>
              <motion.div
                className="absolute inset-0"
                style={{ y: personY }}
                initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)', scale: 0.96 }}
                animate={go({ opacity: 1, clipPath: 'inset(0% 0 0 0)', scale: 1 })}
                transition={{ duration: 1.4, ease: EASE, delay: 0.55 }}
              >
                <Image
                  src="/img/jafar-cutout.webp"
                  alt="Portrait of Jafar Olawale in a navy blazer and blue-tinted glasses"
                  fill
                  priority
                  sizes="(min-width: 1024px) 520px, 90vw"
                  className="object-contain object-bottom drop-shadow-[0_18px_24px_rgba(20,18,14,0.18)]"
                />
              </motion.div>
            </div>
            {/* Magazine spine caption: runs up the left edge, clear of the figure. */}
            <motion.figcaption
              className="label absolute left-0 top-1 rotate-180 whitespace-nowrap opacity-60 [writing-mode:vertical-rl]"
              initial={{ opacity: 0, y: -12 }}
              animate={go({ opacity: 0.6, y: 0 })}
              transition={{ duration: 0.9, ease: EASE, delay: 1.2 }}
            >
              Fig. 001 — Jafar Olawale · Lagos
            </motion.figcaption>
          </motion.figure>
        </div>

        <div className="label flex items-center justify-between gap-6 border-t border-[var(--hair)] py-5 opacity-70">
          <span className="hidden sm:inline">Curious by default. Intentional by design.</span>
          <Link href="/#about" className="-my-1.5 inline-flex items-center gap-2 py-1.5">
            Scroll to discover <ArrowDown size={13} />
          </Link>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </section>
  );
}
