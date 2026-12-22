# Jafar Olawale · Portfolio

Personal site for Jafar Olawale: entrepreneur, business builder and technology enthusiast, Lagos.

**Live:** https://jafar-olawale-portfolio.vercel.app

## Design

Premium-property direction: warm paper, deep ink, brass rules. Instrument Serif (display, italic for the emotional word) and Archivo (labels and body), self-hosted through Fontsource (`@fontsource/archivo`, `@fontsource/instrument-serif`) so `next build` never calls out to Google Fonts.

- Landing screen: the JO mark draws itself on a frosted-glass card over slow-drifting brass, sage and warm colour fields; the card’s glare follows the pointer and the colour fields parallax behind it. Scroll, swipe, click or press a key and the curtain lifts away while the logo flies into the navbar. It is a real modal while it shows — focus is trapped inside it, `Escape` dismisses it, and the page behind is inert (set from JS, so no-JS visitors are not locked out; a `<noscript>` fallback hides the intro and shows the final state of the reveals). The card, label and pill are visible from first paint (transform-only settle) so the intro never delays LCP or hides the focused control. Shown once per session, skipped for links to a section (`/#contact`) and for reduced motion (and hidden from first paint for those visitors).
- Site-wide glass system: a fixed warm colour field (`.site-ambient` in `app/layout.tsx`) sits behind every page, and frosted surfaces refract it — `.glass` panels and cards, `.glass-dark` panels on ink sections, `.glass-chip` labels, `.glass-frame` screenshot plates, `.glass-hover` (hover sheen; `.glass-work` for the dark `/work` rail hover), `.nav-glass` and pill `.btn` CTAs. They share one recipe: translucent gradient, `backdrop-filter` blur + saturation, inner highlight and warm shadow. Blur drops to 9–11px at ≤640px, and browsers without `backdrop-filter` get opaque fallbacks. The intro keeps its own `.jo-glass*` card (stronger blur, pointer-fed glare).
- Hero portrait is a transparent cutout standing in a frosted brass arch (`.hero-arch`).
- Motion (Framer Motion): masked headline reveals, self-drawing section rules, ghosted section numbers, project index with a cursor-following thumbnail, scroll-driven horizontal rail on `/work`, brass reading-progress line. Everything respects `prefers-reduced-motion`.
- Colour tokens live in `app/globals.css`. Small brass text on paper uses `brass-deep` (≥ 5:1 on both `paper` and `paper-2`); `.on-dark` sections switch it to `brass-lt`.

## The JO mark

Heavy J, high-contrast O, a hairline lintel over both and a brass full stop. Source of truth is `components/Logo.tsx` (the flat mark, used in the navbar and the glass intro card; intro styles live in `.jo-intro*` / `.jo-glass*` in `app/globals.css`); static copies live in `public/brand/` (`jo-mark.svg`, `jo-mark-light.svg`, `jo-badge.svg`) and `app/icon.svg` is the favicon. The same geometry drives the video stings and watermark in the video studio.

## Projects

`data/projects.ts` is the single source of truth for the work index, the `/work` rail, each project page, the sitemap and per-project Open Graph tags.

```ts
type Project = {
  slug;
  number;
  name;
  type;
  status;
  category;
  summary;
  tags;
  image;
  imageAlt; // 16:10 plate in public/img/projects/ (1600×1000 WebP)
  stack: TechKey[]; // technologies the project actually uses; [] for paper-stage concepts
  context;
  work;
  stage;
  next;
  link?;
  linkLabel?; // only for projects that are publicly live
  caseStudy?; // flagship write-up: principle, flow steps, real screens, enforced rules, honest limits
  snapshot?; // lighter proof for live ventures: concrete facts, real screens, honest limits
  exploration?; // concept-stage thinking: heading, intro, points[]
};
```

- **Case studies** (Kautions, HAMLET): `caseStudy` adds three extra sections to the project page — a numbered “How it works” flow, a “Screens” gallery of captures from the live product (wide 16:10 plates and portrait phone frames), and “Built to hold”, a two-column list of rules the system enforces. Screens live in `public/img/projects/` alongside the hero plates (`kautions-checkin.webp`, `kautions-claim.webp`, `kautions-settled.webp`, `hamlet-how.webp`, `hamlet-safety.webp`, `hamlet-partner.webp` 760×1425 or 720×1350; wide plates 1600×1000 or 1440×900).
- **Platform snapshots** (Abundance Abodes, Sparkly Space, ReciMatch): `snapshot` adds an “On the platform” section after the context — four verified facts, real screens (`abundance-listings.webp`, `abundance-consultation.webp`, `abundance-crest.webp`, `sparkly-quote.webp`, `sparkly-bournemouth.webp`, `sparkly-services.webp`, `recimatch-signin.webp`, `recimatch-faq.webp`, `recimatch-mobile.webp`) and an honest-limits line. Only facts visible on the live site or in the repo belong here.

- **Live links are deliberate.** A project only gets `link` when it is publicly reachable. Everything else shows its stack (or says the stack is still open) instead of a stand-in link.
- **Images are real where a site exists** (captured from the live project), and typographic plates drawn in the site's own palette for concepts (`public/img/projects/`).
- **Tech icons** are inline SVG paths from Simple Icons (CC0) in `components/TechIcon.tsx`, rendered through `components/TechStack.tsx`. They inherit `currentColor`, so they need no external requests or icon fonts. Adding a new technology means adding a key to `TechKey`, its path to `TECH`, and the key to a project's `stack`.
- **Concepts** (4BUCKSHUB) and experiments (MyPadi AI) carry an `exploration` block that renders as an extra “What I’m testing” section on the project page.

## SEO, CV and machine-readable files

Everything search and AI crawlers read is generated from `site` and `projects` in `data/projects.ts`, so it stays in sync when a project or stage changes.

- **Identity.** `site.name` is Jafar Olawale; `site.fullName` (Jafar Olawale Abdul-Rasheed) is the alternate name in the Person JSON-LD and on the CV. `metadataBase` and every canonical, Open Graph and JSON-LD URL resolve from `site.url` — after adding a custom domain, update that one value (plus the domain in Vercel) and everything follows.
- **Structured data.** `app/layout.tsx` emits a JSON-LD `@graph` with `Person` (`#person`), `WebSite` (`#website`), `ProfilePage` and an `ItemList` of projects. `/work` adds a `CollectionPage` and breadcrumbs; each `/work/[slug]` adds a `CreativeWork` with `author`/`creator` pointing at `#person` and a `BreadcrumbList`. Per-page metadata carries title, description, keywords, author, canonical, Open Graph and Twitter cards.
- **`/llms.txt`** (`app/llms.txt/route.ts`, `text/plain`): an llmstxt.org-style overview of Jafar Olawale, every project (context, case-study and snapshot facts, honest limits, stack) and links to pages and social profiles.
- **`/robots.txt`** (`app/robots.txt/route.ts`, `text/plain`): allows all crawlers, explicitly welcomes major AI crawlers, names `site.fullName`, and points to `/llms.txt`, the sitemap and the host. The root layout also links `/llms.txt` via `<link rel="alternate" type="text/plain">`.
- **`/sitemap.xml`** (`app/sitemap.ts`): home, `/work`, each project page (case studies at higher priority) and the CV.
- **`/manifest.webmanifest`** (`app/manifest.ts`): installable name, colours and icons.
- **CV.** `public/cv/jafar-olawale-cv.pdf` is a one-page, A4, branded CV (paper/ink/brass, Instrument Serif + Archivo, name as Jafar Olawale Abdul-Rasheed). It is linked with a `download` attribute from the about block and the contact section; the download filename is `site.cvFilename`. Regenerate the PDF from the same content if anything material changes.
- **Vercel Web Analytics** is mounted in the root layout (`<Analytics />`); enable it in the Vercel dashboard if the project does not have it on already.

## Structure

```
app/                    routes: /, /work, /work/[slug], not-found, icon,
                        llms.txt + robots.txt (route handlers), sitemap.ts, manifest.ts,
                        error.tsx + global-error.tsx (error boundaries)
components/             Masthead, Statement, Index, Now, Approach, Contact, Nav, Intro, Logo,
                        WorkRail, TechIcon, TechStack, Reveal, SectionHead
data/projects.ts        projects + site metadata (single source of truth)
lib/motion.ts           shared easing and variants
lib/useReducedMotionSafe.ts  hydration-safe prefers-reduced-motion hook
tests/                  Vitest data and asset invariants
public/img/             portrait (cutout + original) and Open Graph image
public/img/projects/    project plates and case-study screens (WebP)
public/icons/           192px and 512px PWA icons (generated from the JO badge)
public/cv/              downloadable CV (PDF)
public/brand/           logo files
.github/workflows/      CI: lint, typecheck, test, build
```

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint         # eslint (flat config from eslint-config-next)
npm run typecheck    # tsc --noEmit
npm test             # vitest run (data + asset invariants)
npm run format       # prettier --write .
npm run build && npm start
```

Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion. Node 22 (see `.nvmrc`). Deploys from `main` on Vercel; pushing to `main` ships to production. `.github/workflows/ci.yml` runs lint, typecheck, test and build on every push and pull request.

## Content notes

Project copy describes work as it actually stands (live, live demo, in development, exploration, concept); update `data/projects.ts` as projects ship. Add case studies, galleries and metrics there when available. `tests/projects.test.ts` guards the invariants that matter: unique slugs/numbers, known stack keys, real image files with real dimensions, unique figure numbers, non-empty copy and an https-only link policy. `npm audit` is clean; the PostCSS advisory that used to ship inside Next 15 is resolved by the Next 16 upgrade.
