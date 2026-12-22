'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { motion } from 'framer-motion';
import { Logo } from './Logo';
import { EASE } from '@/lib/motion';
import { useReducedMotionSafe } from '@/lib/useReducedMotionSafe';

const SEEN = 'jo-intro-seen';
const ORBS = ['a', 'b', 'c', 'd'] as const;

/** Focusable elements we keep Tab cycling through while the curtain is up. */
const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

type Ctx = { revealed: boolean; setRevealed: (v: boolean) => void };
const IntroContext = createContext<Ctx>({ revealed: true, setRevealed: () => {} });

/** `revealed` flips to true the moment the intro starts leaving, so the hero can animate in underneath it. */
export const useIntro = () => useContext(IntroContext);

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [revealed, setRevealed] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const value = useMemo(() => ({ revealed, setRevealed }), [revealed]);
  return (
    <IntroContext.Provider value={value}>
      <IntroGate contentRef={contentRef} />
      {/* The page behind the curtain is made inert by IntroGate while it is up:
          no tab stops and no screen-reader content, so the intro behaves like the
          modal it claims to be. The attribute is set from an effect rather than
          server-rendered, so a visitor without JavaScript is never locked out. */}
      <div ref={contentRef}>{children}</div>
    </IntroContext.Provider>
  );
}

type Fly = { dx: number; dy: number; s: number };

function IntroGate({ contentRef }: { contentRef: React.RefObject<HTMLDivElement | null> }) {
  const { setRevealed } = useIntro();
  const reduce = useReducedMotionSafe();
  const [phase, setPhase] = useState<'intro' | 'exit' | 'done'>('intro');
  const [fly, setFly] = useState<Fly>({ dx: 0, dy: 0, s: 1 });
  const logoRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLButtonElement>(null);
  const phaseRef = useRef(phase);
  const skipLockRef = useRef(false);
  const scrollRestorationRef = useRef<ScrollRestoration>('auto');

  // Keep the ref in step with state without writing to it during render.
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  // Pointer feeds the glass glare on the card and a soft parallax on the colour fields.
  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const root = rootRef.current;
    if (!root) return;
    root.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3));
    root.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3));
    const r = cardRef.current?.getBoundingClientRect();
    if (r) {
      root.style.setProperty('--gx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      root.style.setProperty('--gy', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    }
  };

  // Skip for reduced motion, for visitors who already saw it this session, and for
  // links to a section (/#contact), which must land on that section.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN) === '1';
    } catch {}
    if (reduce || seen || window.location.hash.length > 1) {
      // Skip the scroll lock/focus trap too; the lock effect runs later in this
      // same commit and checks this flag.
      skipLockRef.current = true;
      /* eslint-disable react-hooks/set-state-in-effect -- reading sessionStorage to skip the intro is external-system sync. */
      setPhase('done');
      setRevealed(true);
      /* eslint-enable react-hooks/set-state-in-effect */
    } else {
      skipLockRef.current = false;
      // the browser restores the last scroll position on reload; the intro must always lead into the top of the page
      if ('scrollRestoration' in history) {
        scrollRestorationRef.current = history.scrollRestoration;
        history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);
    }
    return () => {
      if ('scrollRestoration' in history) history.scrollRestoration = scrollRestorationRef.current;
    };
  }, [reduce, setRevealed]);

  const leave = useCallback(() => {
    if (phaseRef.current !== 'intro') return;
    // guard immediately so a click plus a keydown in the same tick cannot start two exits
    phaseRef.current = 'exit';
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
  // Focus is moved into the dialog and trapped there, and Escape dismisses it.
  useEffect(() => {
    if (phase !== 'intro' || reduce || skipLockRef.current) return;
    const root = document.documentElement;
    const content = contentRef.current;
    root.classList.add('intro-active');
    root.style.overflow = 'hidden';
    content?.setAttribute('inert', '');

    const previouslyFocused = document.activeElement as HTMLElement | null;
    pillRef.current?.focus();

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
      if (e.key === 'Escape') {
        e.preventDefault();
        leave();
        return;
      }
      if (['Enter', ' ', 'ArrowDown', 'PageDown', 'End', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        leave();
      }
    };
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !rootRef.current) return;
      const items = Array.from(rootRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = rootRef.current.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('touchstart', ts, { passive: true });
    window.addEventListener('touchmove', tm, { passive: true });
    window.addEventListener('keydown', key);
    window.addEventListener('keydown', trap);
    return () => {
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchstart', ts);
      window.removeEventListener('touchmove', tm);
      window.removeEventListener('keydown', key);
      window.removeEventListener('keydown', trap);
      content?.removeAttribute('inert');
      // There is no trigger to return to (the intro is a splash screen), so put
      // focus at the top of the page's main content unless something else owns it.
      if (previouslyFocused && previouslyFocused !== document.body && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      } else {
        document.getElementById('main')?.focus({ preventScroll: true });
      }
    };
  }, [phase, leave, reduce, contentRef]);

  useEffect(() => {
    if (phase === 'done') {
      document.documentElement.classList.remove('intro-active');
      document.documentElement.style.overflow = '';
      // put the browser's scroll-restore behaviour back the way we found it
      if ('scrollRestoration' in history) history.scrollRestoration = scrollRestorationRef.current;
    }
  }, [phase]);

  // Leaving the page mid-intro (browser Back) must not leave the next page locked.
  useEffect(
    () => () => {
      document.documentElement.classList.remove('intro-active');
      document.documentElement.style.overflow = '';
    },
    [],
  );

  if (phase === 'done') return null;
  const exiting = phase === 'exit';

  return (
    <div
      ref={rootRef}
      className="jo-intro fixed inset-0 z-[100] overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome"
      onClick={leave}
      onPointerMove={handleMove}
    >
      {/* the curtain: warm base, slow colour fields, grain */}
      <motion.div
        className="absolute inset-0 bg-paper"
        initial={false}
        animate={{ y: exiting ? '-101%' : '0%' }}
        transition={{ duration: 1.05, ease: EASE, delay: exiting ? 0.12 : 0 }}
      >
        <div aria-hidden className="jo-intro-bg" />
        {ORBS.map((k) => (
          <span key={k} aria-hidden className={`jo-intro-orb jo-orb-${k}`}>
            <span />
          </span>
        ))}
        <div aria-hidden className="jo-intro-vignette" />
        <div aria-hidden className="jo-intro-grain" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-brass" />
      </motion.div>

      {/* the mark draws on a frosted-glass card, then flies into the navbar */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-20 pt-6">
        <motion.div
          ref={cardRef}
          className="jo-glass"
          initial={reduce ? false : { y: 26, scale: 0.965 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={reduce ? { duration: 0 } : { duration: 0.9, ease: EASE, delay: 0.08 }}
        >
          <motion.div
            className="jo-glass-pane"
            initial={false}
            animate={{ opacity: exiting ? 0 : 1 }}
            transition={{ duration: exiting ? 0.38 : 0, ease: 'easeOut' }}
          >
            <span className="jo-glass-glare" />
          </motion.div>

          <motion.div
            ref={logoRef}
            className="relative z-10 w-[min(44vw,226px,24svh)] min-w-[148px]"
            initial={false}
            animate={exiting ? { x: fly.dx, y: fly.dy, scale: fly.s } : { x: 0, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE }}
            onAnimationComplete={() => exiting && setPhase('done')}
          >
            <Logo pulse className="h-auto w-full" />
          </motion.div>

          <motion.div
            className="label relative z-10 mt-7 text-center"
            initial={reduce ? false : { y: 14 }}
            animate={exiting ? { opacity: 0, y: 18 } : { opacity: 1, y: 0 }}
            transition={exiting ? { duration: 0.35, ease: EASE } : { duration: 0.9, ease: EASE, delay: 0.35 }}
          >
            <p className="tracking-[0.42em]">Jafar Olawale</p>
            <p className="jo-glass-sub mt-3 text-balance text-brass-deep">Business · Property · Technology</p>
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center px-4">
        <motion.button
          ref={pillRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            leave();
          }}
          className="jo-glass-pill label pointer-events-auto"
          initial={reduce ? false : { y: 12 }}
          animate={exiting ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
          transition={exiting ? { duration: 0.35, ease: EASE } : { duration: 0.8, ease: EASE, delay: 0.55 }}
        >
          <span>Scroll or click to enter</span>
          <span aria-hidden className="relative block h-px w-7 overflow-hidden bg-[rgba(20,18,14,0.18)] sm:w-9">
            <motion.span
              className="absolute inset-y-0 left-0 w-4 bg-brass"
              animate={{ x: ['-110%', '260%'] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </motion.button>
      </div>
    </div>
  );
}
