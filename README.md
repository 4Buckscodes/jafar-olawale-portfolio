# Jafar Olawale · Portfolio

Personal site for Jafar Olawale: entrepreneur, business builder and technology enthusiast, Lagos.

**Live:** https://jafar-olawale-portfolio.vercel.app

## Design

Premium-property direction: warm paper, deep ink, brass rules. Instrument Serif (display, italic for the emotional word) and Archivo (labels and body), both via `next/font`.

- Landing screen: the JO mark draws itself; scroll, swipe, click or press a key and the screen lifts away while the logo flies into the navbar. Shown once per session, skipped for reduced motion.
- Hero portrait is a transparent cutout standing on the page rule.
- Motion (Framer Motion): masked headline reveals, self-drawing section rules, ghosted section numbers, project index with a cursor-following thumbnail, scroll-driven horizontal rail on `/work`, brass reading-progress line. Everything respects `prefers-reduced-motion`.

## The JO mark

Heavy J, high-contrast O, a hairline lintel over both and a brass full stop. Source of truth is `components/Logo.tsx`; static copies live in `public/brand/` (`jo-mark.svg`, `jo-mark-light.svg`, `jo-badge.svg`) and `app/icon.svg` is the favicon. The same geometry drives the video stings and watermark in the video studio.

## Structure

```
app/                 routes: /, /work, /work/[slug], sitemap, robots, icon
components/          Masthead, Statement, Index, Now, Approach, Contact, Nav, Intro, Logo, WorkRail, ...
data/projects.ts     projects + site metadata (single source of truth)
lib/motion.ts        shared easing and variants
public/img/          portrait (cutout + original) and Open Graph image
public/brand/        logo files
```

## Develop

```bash
npm install
npm run dev
npm run build && npm start
```

Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion.

## Content notes

Project copy describes work as it actually stands (in development, exploration, concept); update `data/projects.ts` as projects ship. Add case-study metrics and screenshots there when available.
