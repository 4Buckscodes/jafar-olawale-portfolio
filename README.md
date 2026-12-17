# Jafar Olawale · Portfolio

Personal site for Jafar Olawale: entrepreneur, business builder and technology enthusiast, Lagos.

**Live:** https://jafar-olawale-portfolio.vercel.app

## Design

Premium-property direction: warm paper, deep ink, brass rules. Instrument Serif (display, italic for the emotional word) and Archivo (labels and body), both via `next/font`.

- Landing screen: the JO mark draws itself; scroll, swipe, click or press a key and the screen lifts away while the logo flies into the navbar. Shown once per session, skipped for reduced motion.
- Hero portrait is a transparent cutout standing on the page rule.
- Motion (Framer Motion): masked headline reveals, self-drawing section rules, ghosted section numbers, project index with a cursor-following thumbnail, scroll-driven horizontal rail on `/work`, brass reading-progress line. Everything respects `prefers-reduced-motion`.
- Colour tokens live in `app/globals.css`. Small brass text on paper uses `brass-deep` (≥ 5:1 on both `paper` and `paper-2`); `.on-dark` sections switch it to `brass-lt`.

## The JO mark

Heavy J, high-contrast O, a hairline lintel over both and a brass full stop. Source of truth is `components/Logo.tsx`; static copies live in `public/brand/` (`jo-mark.svg`, `jo-mark-light.svg`, `jo-badge.svg`) and `app/icon.svg` is the favicon. The same geometry drives the video stings and watermark in the video studio.

## Projects

`data/projects.ts` is the single source of truth for the work index, the `/work` rail, each project page, the sitemap and per-project Open Graph tags.

```ts
type Project = {
  slug, number, name, initials, type, status, category,
  summary, tags,
  image, imageAlt,        // 16:10 plate in public/img/projects/ (1600×1000 WebP)
  stack: TechKey[],       // technologies the project actually uses; [] for paper-stage concepts
  context, work, stage, next,
  link?, linkLabel?,      // only for projects that are publicly live
  caseStudy?,             // flagship write-up: principle, flow steps, real screens, enforced rules, honest limits
  exploration?,           // concept-stage thinking: heading, intro, points[]
};
```

- **Case studies** (currently Kautions): `caseStudy` adds three extra sections to the project page — a numbered “How it works” flow, a “Screens” gallery of captures from the live demo (wide 16:10 plates and portrait phone frames), and “Built to hold”, a two-column list of rules the system enforces. Screens live in `public/img/projects/` alongside the hero plates (`kautions-mediation.webp` 1600×1000; `kautions-checkin.webp`, `kautions-claim.webp`, `kautions-settled.webp` 760×1425).

- **Live links are deliberate.** A project only gets `link` when it is publicly reachable. Everything else shows its stack (or says the stack is still open) instead of a stand-in link.
- **Images are real where a site exists** (captured from the live project), and typographic plates drawn in the site's own palette for concepts (`public/img/projects/`).
- **Tech icons** are inline SVG paths from Simple Icons (CC0) in `components/TechIcon.tsx`, rendered through `components/TechStack.tsx`. They inherit `currentColor`, so they need no external requests or icon fonts. Adding a new technology means adding a key to `TechKey`, its path to `TECH`, and the key to a project's `stack`.
- **Concepts** (ReciMatch, 4BUCKSHUB) and experiments carry an `exploration` block that renders as an extra “What I’m testing” section on the project page.

## Structure

```
app/                    routes: /, /work, /work/[slug], not-found, sitemap, robots, icon
components/             Masthead, Statement, Index, Now, Approach, Contact, Nav, Intro, Logo,
                        WorkRail, TechIcon, TechStack, Reveal, SectionHead
data/projects.ts        projects + site metadata (single source of truth)
lib/motion.ts           shared easing and variants
lib/useReducedMotionSafe.ts  hydration-safe prefers-reduced-motion hook
public/img/             portrait (cutout + original) and Open Graph image
public/img/projects/    project plates (1600×1000 WebP)
public/brand/           logo files
```

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint
npm run build && npm start
```

Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion. Deploys from `main` on Vercel; pushing to `main` ships to production.

## Content notes

Project copy describes work as it actually stands (live demo, in development, exploration, concept); update `data/projects.ts` as projects ship. Add case studies, galleries and metrics there when available. `npm audit` flags a PostCSS advisory inside Next 15; the fix currently requires Next 16, so it is left until that upgrade.
