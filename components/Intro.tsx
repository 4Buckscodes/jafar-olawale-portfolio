'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Logo } from './Logo';
import { EASE } from '@/lib/motion';
import { useReducedMotionSafe } from '@/lib/useReducedMotionSafe';

const SEEN = 'jo-intro-seen';

type Ctx = { revealed: boolean; setRevealed: (v: boolean) => void };
const IntroContext = createContext<Ctx>({ revealed: true, setRevealed: () => {} });

/** `revealed` flips to true the moment the intro starts leaving, so the hero can animate in underneath it. */
export const useIntro = () => useContext(IntroContext);

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <IntroContext.Provider value={{ revealed, setRevealed }}>
      <IntroGate />
      {children}
    </IntroContext.Provider>
  );
}

type Fly = { dx: number; dy: number; s: number };

function IntroGate() {
  const { setRevealed } = useIntro();
  const reduce = useReducedMotionSafe();
  const [phase, setPhase] = useState<'intro' | 'exit' | 'done'>('intro');
  const [fly, setFly] = useState<Fly>({ dx: 0, dy: 0, s: 1 });
  const [mounted, setMounted] = useState(false);
  const logoRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  // Skip for reduced motion and for visitors who already saw it this session.
  useEffect(() => {
    setMounted(true);
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN) === '1';
    } catch {}
    if (reduce || seen) {
      setPhase('done');
      setRevealed(true);
    } else {
      // the browser restores the last scroll position on reload; the intro must always lead into the top of the page
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
    }
  }, [reduce, setRevealed]);

  const leave = useCallback(() => {
    if (phaseRef.current !== 'intro') return;
    const target = document.querySelector('#nav-logo svg') as SVGElement | null;
    const from = logoRef.current?.getBoundingClientRect();
    if (target && from) {
      const t = target.getBoundingClientRect();
      setFly({
        dx: t.left + t.width / 2 - (from.left + from.width / 2),
        dy: t.top + t.height / 2 - (from.top + from.height / 2),
        s: t.width / from.width,
      });
    }
    try {
      sessionStorage.setItem(SEEN, '1');
    } catch {}
    setPhase('exit');
    setRevealed(true);
    // give the page back its scroll once the curtain is clearly moving
    window.setTimeout(() => {
      document.documentElement.style.overflow = '';
    }, 450);
  }, [setRevealed]);

  // Lock scroll while the intro is up; any scroll / swipe / click / key lets the visitor in.
  useEffect(() => {
    if (!mounted || phase !== 'intro') return;
    const root = document.documentElement;
    root.classList.add('intro-active');
    root.style.overflow = 'hidden';
    let y0 = 0;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) > 3) leave();
    };
    const ts = (e: TouchEvent) => {
      y0 = e.touches[0].clientY;
    };
    const tm = (e: TouchEvent) => {
      if (Math.abs(e.touches[0].clientY - y0) > 14) leave();
    };
    const key = (e: KeyboardEvent) => {
      if (['Enter', ' ', 'ArrowDown', 'PageDown', 'End', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        leave();
      }
    };
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('touchstart', ts, { passive: true });
    window.addEventListener('touchmove', tm, { passive: true });
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchstart', ts);
      window.removeEventListener('touchmove', tm);
      window.removeEventListener('keydown', key);
    };
  }, [mounted, phase, leave]);

  useEffect(() => {
    if (phase === 'done') {
      document.documentElement.classList.remove('intro-active');
      document.documentElement.style.overflow = '';
    }
  }, [phase]);

  if (phase === 'done') return null;
  const exiting = phase === 'exit';

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-label="Welcome" onClick={leave}>
      {/* the curtain */}
      <motion.div
        className="absolute inset-0 bg-paper"
        initial={false}
        animate={{ y: exiting ? '-101%' : '0%' }}
        transition={{ duration: 1.05, ease: EASE, delay: exiting ? 0.12 : 0 }}
      >
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'radial-gradient(circle at 50% 42%, #f7f4ec 0%, #eae5d9 100%)' }}
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-brass" />
      </motion.div>

      {/* the logo: draws on the curtain, then flies into the navbar */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          ref={logoRef}
          className="-mt-10 w-[min(62vw,380px,40svh)] min-w-[170px]"
          initial={false}
          animate={exiting ? { x: fly.dx, y: fly.dy, scale: fly.s } : { x: 0, y: 0, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
          onAnimationComplete={() => exiting && setPhase('done')}
        >
          <Logo pulse className="h-auto w-full" />
        </motion.div>

        <motion.div
          className="label mt-8 text-center"
          initial={{ opacity: 0, y: 14 }}
          animate={exiting ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
          transition={exiting ? { duration: 0.4, ease: EASE } : { duration: 0.9, ease: EASE, delay: 1.7 }}
        >
          <p className="tracking-[0.42em]">Jafar Olawale</p>
          <p className="mt-3 text-brass-deep">Business · Property · Technology</p>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-7 flex justify-center">
        <motion.button
          type="button"
          onClick={leave}
          className="label pointer-events-auto flex flex-col items-center gap-3 px-6 py-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: exiting ? 0 : 0.75 }}
          transition={{ duration: 0.8, delay: exiting ? 0 : 2.4 }}
        >
          <span>Scroll or click to enter</span>
          <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-[var(--hair)]">
            <motion.span
              className="absolute inset-x-0 top-0 h-4 bg-brass"
              animate={{ y: ['-100%', '260%'] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </motion.button>
      </div>
    </div>
  );
}
