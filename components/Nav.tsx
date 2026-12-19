'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from './Logo';

const links = [
  ['About', '/#about'],
  ['Work', '/work'],
  ['Now', '/#now'],
  ['Contact', '/#contact'],
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  // Move focus into the menu when it opens and close it on Escape. Only Escape
  // returns focus to the toggle: a link click should let focus follow navigation
  // instead of being pulled back to the header.
  useEffect(() => {
    if (!open) return;
    const toggle = document.activeElement as HTMLElement | null;
    menuRef.current?.querySelector<HTMLElement>('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        restoreFocus.current = true;
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (restoreFocus.current) {
        restoreFocus.current = false;
        if (toggle && document.contains(toggle)) toggle.focus();
      }
    };
  }, [open]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="nav-glass fixed inset-x-0 top-0 z-50">
        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-brass"
          style={{ scaleX: progress }}
        />
        <div className="wrap flex h-[72px] items-center justify-between">
          <Link href="/" id="nav-logo" aria-label="Jafar Olawale, home" className="block">
            <Logo animate={false} className="h-9 w-auto" />
          </Link>
          <nav aria-label="Primary" className="label hidden items-center gap-10 md:flex">
            {links.map(([l, h]) => (
              <Link key={h} href={h} className="u-link py-1">
                {l}
              </Link>
            ))}
          </nav>
          <Link href="/#contact" className="label u-link hidden items-center gap-2 py-1 md:inline-flex">
            Start a conversation <ArrowUpRight size={14} />
          </Link>
          <button
            type="button"
            className="-mr-3 grid h-11 w-11 place-items-center md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <nav aria-label="Mobile" className="border-t border-white/45 bg-transparent md:hidden">
            <div id="mobile-menu" ref={menuRef} className="wrap flex flex-col py-4">
              {links.map(([l, h]) => (
                <Link
                  key={h}
                  href={h}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-[var(--hair)] py-5 font-serif text-3xl"
                >
                  {l}
                  <ArrowUpRight size={18} />
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
