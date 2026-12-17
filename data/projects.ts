export type TechKey =
  | 'nextjs'
  | 'react'
  | 'typescript'
  | 'tailwindcss'
  | 'supabase'
  | 'postgresql'
  | 'drizzle'
  | 'zod'
  | 'vitest'
  | 'vercel'
  | 'ollama';

/** A real screen captured from the live product, shown in a case study gallery. */
export type CaseScreen = {
  src: string;
  alt: string;
  /** 'wide' renders a 16:10 plate; 'phone' renders a portrait handset frame. */
  format: 'wide' | 'phone';
  figure: string;
  label: string;
  caption: string;
  width: number;
  height: number;
};

export type CaseStudy = {
  /** The one-line idea the product turns on, set as a pull quote under the context. */
  principle: string;
  flow: {
    title: string;
    intro: string;
    steps: { title: string; body: string }[];
  };
  screens: {
    title: string;
    intro: string;
    items: CaseScreen[];
  };
  guarantees: {
    title: string;
    intro: string;
    items: { rule: string; how: string }[];
  };
  /** Honest limits of the current stage. */
  note: string;
};

/** For concepts: the open questions and thinking being tested before a build. */
export type Exploration = {
  heading: string;
  intro: string;
  points: { title: string; body: string }[];
};

export type Project = {
  slug: string;
  number: string;
  name: string;
  initials: string;
  type: string;
  status: string;
  category: 'Ventures' | 'Experiments';
  summary: string;
  tags: string[];
  /** Project plate shown in the work index, the rail and the project page. 16:10. */
  image: string;
  imageAlt: string;
  /** Technologies the project is actually built with. Empty for paper-stage concepts. */
  stack: TechKey[];
  context: string;
  work: string[];
  stage: string;
  next: string;
  /** Only set for projects that are publicly live. */
  link?: string;
  linkLabel?: string;
  /** Flagship write-up: how it works, real screens, enforced rules. */
  caseStudy?: CaseStudy;
  /** Concept-stage thinking: what the idea is testing. */
  exploration?: Exploration;
};

export const projects: Project[] = [
  {
    slug: 'kautions',
    number: '01',
    name: 'Kautions',
    initials: 'K',
    type: 'Property fintech',
    status: 'Live demo',
    category: 'Ventures',
    summary:
      'A caution-fee custody and dispute platform that holds rental deposits fairly, verifies check-in and check-out evidence, and releases only what is undisputed.',
    tags: ['PropTech', 'Escrow', 'Dispute resolution'],
    image: '/img/projects/kautions.webp',
    imageAlt:
      'Kautions homepage — “Your deposit deserves a fair process.” beside a protected custody card showing ₦100,000.',
    stack: ['nextjs', 'react', 'typescript', 'postgresql', 'drizzle', 'zod', 'vitest'],
    context:
      'Caution deposits are often held on trust alone. When a damage claim arises, guests and hosts can end up in a one-sided process with no shared record of the property’s condition. Kautions is built around neutral custody: check-in and check-out evidence is hashed and timestamped, undisputed funds are released straight away, and only the genuinely disputed amount stays on hold. Silence never counts as agreement.',
    work: [
      'Escrow state machine with a double-entry ledger and hash-chained audit trail',
      'Offline-first PWA for hashed, timestamped check-in and check-out evidence',
      'Claims workflow with partial release and a silence-never-approves rule',
      'Dispute mediation console with side-by-side evidence and SLA timers',
      'Shortlet-first rule profile on a vertical-agnostic core',
      'Adapter interfaces for payment, messaging and KYC providers',
    ],
    stage: 'MVP-1, live as a public demo',
    next: 'Connect production payment, messaging and identity providers, complete the settlement cash-out leg, then pilot with shortlet operators.',
    link: 'https://kautions.vercel.app',
    linkLabel: 'Visit Kautions',
    caseStudy: {
      principle: 'Only what is genuinely disputed stays on hold.',
      flow: {
        title: 'From deposit to decision.',
        intro:
          'One flow, under rules pinned to the escrow profile when it is created. Money moves at four points, and every move is a balanced ledger transaction.',
        steps: [
          {
            title: 'Fund the deposit',
            body: 'The guest pays the ₦100,000 caution deposit plus a 5% custody fee. The posting moves the deposit into escrow liability, where the host cannot draw on it while the stay runs.',
          },
          {
            title: 'Seal the check-in',
            body: 'The host photographs five areas in the app. Each file is hashed on the phone, re-verified on the server and stored write-once beside the keycard count and any pre-existing defects.',
          },
          {
            title: 'Record the check-out',
            body: 'The same five areas are photographed and sealed again, and a 48-hour claim window opens. Windows come from the pinned profile, not from hard-coded dates.',
          },
          {
            title: 'Claim, then release the rest',
            body: 'The host gives a reason, an amount, photos and a repair quote. In one transaction Kautions holds only the disputed ₦40,000 and sends the other ₦60,000 back to the guest.',
          },
          {
            title: 'Mediate, then settle',
            body: 'The guest accepts or contests. A mediator weighs sealed check-in against check-out and rules to uphold, split or dismiss. Payouts post to the ledger; the audit chain records the decision.',
          },
        ],
      },
      screens: {
        title: 'One run, screen by screen.',
        intro:
          'Captured from the public demo: a ₦100,000 deposit on a Lekki Phase 1 apartment, a ₦40,000 damage claim, a guest contest and a mediator’s 50/50 split. Names and photos are sample data; no real money moves.',
        items: [
          {
            src: '/img/projects/kautions-mediation.webp',
            alt: 'Mediator case file showing sealed Check-In and Check-Out photos side by side, a pre-existing scratch noted on the TV bezel, and a Split 50/50 decision being drafted for ₦20,000.',
            format: 'wide',
            figure: '02',
            label: 'In mediation — the case file',
            caption:
              'The mediator sees the same five areas from check-in and check-out, each sealed with a hash. A 50/50 split is drafted on the award calculator; the written rationale goes to both parties.',
            width: 1600,
            height: 1000,
          },
          {
            src: '/img/projects/kautions-checkin.webp',
            alt: 'Host check-in screen on a phone: sealed thumbnails with hash fragments, keycards handed over set to 2, a pre-existing scratch on the TV bezel noted, and a Seal Check-In button.',
            format: 'phone',
            figure: '03',
            label: 'Check-in, sealed',
            caption:
              'Each area is fingerprinted on the phone the moment it is captured. Keycards and existing damage are recorded before the stay starts, so they cannot be blamed on the guest later.',
            width: 760,
            height: 1425,
          },
          {
            src: '/img/projects/kautions-claim.webp',
            alt: 'Guest claim view: “Adaeze made a claim. Your ₦60,000 is already coming back.” with ₦60,000 back to you now, ₦40,000 held until this is settled, and a button to review the photos and respond.',
            format: 'phone',
            figure: '04',
            label: 'The claim, and the instant refund',
            caption:
              'Filing a claim does not freeze the whole deposit. The undisputed ₦60,000 is on its way back to the guest the moment the host claims ₦40,000, and contesting costs the guest nothing.',
            width: 760,
            height: 1425,
          },
          {
            src: '/img/projects/kautions-settled.webp',
            alt: 'Settled guest view: ₦0 held, the mediator’s decision awarding ₦20,000 to the host and returning ₦20,000 to the guest, with the rationale quoted and the sealed check-in record below.',
            format: 'phone',
            figure: '05',
            label: 'Settled',
            caption:
              'The mediator’s decision is shown in full to both sides, with the sealed record underneath. Held balance: ₦0. ₦20,000 to the host, ₦20,000 back to the guest.',
            width: 760,
            height: 1425,
          },
        ],
      },
      guarantees: {
        title: 'Enforced, not promised.',
        intro:
          'A custody product is only as trustworthy as the rules it cannot break. Each rule below is enforced in application code and, where it can be, again in the database.',
        items: [
          {
            rule: 'Uncontested money is never held',
            how: 'Filing a claim and releasing the undisputed balance happen in one serialisable transaction under a row lock.',
          },
          {
            rule: 'Silence never approves a claim',
            how: 'A timer sweeps unanswered claims into mediation, and the profile schema rejects any rule that would auto-approve.',
          },
          {
            rule: 'Evidence cannot be swapped',
            how: 'The phone hashes every file with SHA-256; the server recomputes the hash before storing it write-once with Object Lock.',
          },
          {
            rule: 'Every naira is posted twice',
            how: 'Double-entry postings are checked in code and again by a deferred constraint trigger in PostgreSQL.',
          },
          {
            rule: 'Nothing moves twice',
            how: 'Every mutating request carries an idempotency key, and so does every ledger transaction.',
          },
          {
            rule: 'The record cannot be edited',
            how: 'The ledger and audit log are append-only; audit rows are hash-chained per escrow and verified on every read.',
          },
        ],
      },
      note: 'Honest limits: MVP-1 is a public demo. Payment, messaging and identity providers sit behind adapter interfaces with mock implementations, the settlement cash-out leg is still to be built, and no real money moves.',
    },
  },
  {
    slug: 'hamlet',
    number: '02',
    name: 'HAMLET',
    initials: 'H',
    type: 'Property technology',
    status: 'In development',
    category: 'Ventures',
    summary:
      'A shortlet marketplace bringing guests, property owners, agents and managers into one considered booking experience.',
    tags: ['Marketplace', 'Product strategy', 'Real estate'],
    image: '/img/projects/hamlet.webp',
    imageAlt: 'HAMLET homepage — search for shortlets across Lagos with verified listing cards.',
    stack: ['nextjs', 'react', 'typescript', 'supabase', 'postgresql', 'tailwindcss'],
    context:
      'Shortlet discovery and booking can involve fragmented listings, multiple intermediaries and inconsistent guest journeys. HAMLET is being shaped around a unified marketplace experience where listings can be discovered in one place and booking requests follow a consistent process.',
    work: [
      'Marketplace positioning and product direction',
      'Guest-facing listing discovery and booking request journey',
      'Partner model for owners, agents and property managers',
      'Exploration of external listing API integration and cached inventory',
      'Admin and operational workflows',
    ],
    stage: 'Product in development',
    next: 'Continue validating supply, improve listing quality and verification, and complete the booking and partner workflows before scaling the marketplace.',
    link: 'https://hamlet.rest',
    linkLabel: 'Visit HAMLET',
  },
  {
    slug: 'abundance-abode',
    number: '03',
    name: 'Abundance Abodes',
    initials: 'AA',
    type: 'Real estate',
    status: 'Business platform',
    category: 'Ventures',
    summary:
      'Verified property opportunities, advisory and brokerage shaped around clearer decisions and dependable relationships.',
    tags: ['Property consulting', 'Business development'],
    image: '/img/projects/abundance.webp',
    imageAlt: 'Abundance Abodes homepage — “Property That Builds Abundance.” beside an illustration of a home.',
    stack: ['nextjs', 'react', 'typescript', 'tailwindcss', 'vercel'],
    context:
      'Property decisions require more than matching a person with a listing. Buyers, tenants, investors and owners need clearer information, dependable communication and a professional process.',
    work: [
      'Real estate consulting and client requirements discovery',
      'Property sourcing across selected Nigerian markets',
      'Property management and owner relationship development',
      'Business identity, service positioning and a public website',
    ],
    stage: 'Operating business platform',
    next: 'Strengthen the operating processes, expand credible property relationships and publish practical property education through Your Property Padi.',
    link: 'https://abundance-abodes.vercel.app',
    linkLabel: 'Visit Abundance Abodes',
  },
  {
    slug: 'sparklyspace',
    number: '04',
    name: 'SparklySpace',
    initials: 'S',
    type: 'Service operations',
    status: 'Digital project',
    category: 'Ventures',
    summary:
      'A cleaning-services experience connecting customer bookings, service delivery and digital operations.',
    tags: ['Service design', 'Web', 'Operations'],
    image: '/img/projects/sparkly.webp',
    imageAlt:
      'SparklySpace — “We clean, so you can focus on what matters.” beside a freshly cleaned kitchen.',
    stack: ['nextjs', 'react', 'typescript', 'supabase', 'tailwindcss', 'zod', 'vercel'],
    context:
      'Service businesses need a straightforward way for customers to explain what they need and for operators to organise the work. SparklySpace has been developed around a booking flow that captures cleaning type, location, duration, preferred time and payment information.',
    work: [
      'Cleaning service website and customer-facing information',
      'Booking flow with WhatsApp hand-off',
      'Promotion and referral offer planning',
      'Service review collection concept with web dashboard',
    ],
    stage: 'Digital service project',
    next: 'Improve the review collection workflow and connect customer feedback to service quality and repeat business.',
    link: 'https://sparklyspace.vercel.app',
    linkLabel: 'Visit SparklySpace',
  },
  {
    slug: 'mypadi-ai',
    number: '05',
    name: 'MyPadi AI',
    initials: 'MP',
    type: 'Personal AI',
    status: 'Experimenting',
    category: 'Experiments',
    summary:
      'A personal assistant experiment exploring local AI models, automation and useful everyday workflows.',
    tags: ['AI', 'Automation', 'Learning'],
    image: '/img/projects/mypadi-ai.webp',
    imageAlt: 'MyPadi AI cover — “MyPadi AI.” with an orb motif and an Ollama stack line.',
    stack: ['ollama'],
    context:
      'The project grew from an interest in running useful AI tools with greater control over the environment and cost. It includes exploration of local model runtimes and lightweight assistant workflows.',
    work: [
      'Local model experimentation with Ollama',
      'Exploration of small language models and hardware constraints',
      'Open-source assistant tooling and workflow experiments',
    ],
    stage: 'Personal experiment',
    next: 'Keep testing practical use cases, reliability and what can run comfortably on modest hardware.',
  },
  {
    slug: 'recimatch',
    number: '06',
    name: 'ReciMatch',
    initials: 'R',
    type: 'Digital product',
    status: 'Exploration',
    category: 'Experiments',
    summary:
      'A product concept exploring how people discover meals and connect recipes with their needs.',
    tags: ['Product thinking', 'Concept'],
    image: '/img/projects/recimatch.webp',
    imageAlt: 'ReciMatch cover — “ReciMatch.” with a plate-like line illustration on warm paper.',
    stack: [],
    context:
      'The concept is part of a wider interest in building useful digital products. Its user problem, feature set and delivery model still need further validation.',
    work: ['Early product exploration', 'Problem and opportunity framing'],
    stage: 'Early concept',
    next: 'Validate the target user and core problem before committing to a product direction.',
  },
  {
    slug: '4buckshub',
    number: '07',
    name: '4BUCKSHUB',
    initials: '4B',
    type: 'Housing + power',
    status: 'Concept',
    category: 'Experiments',
    summary:
      'An early concept exploring the relationship between housing access and reliable power solutions.',
    tags: ['Housing', 'Energy', 'Concept'],
    image: '/img/projects/4buckshub.webp',
    imageAlt: '4BUCKSHUB cover — “4BucksHub.” with a line drawing of a house and a bolt.',
    stack: [],
    context:
      'Housing and energy are connected practical challenges. 4BUCKSHUB explores whether a useful service or business model can address part of that intersection.',
    work: [
      'Initial concept framing',
      'Exploration of housing and power as connected needs',
    ],
    stage: 'Early concept',
    next: 'Research the market, identify a specific customer problem and test whether a viable solution exists.',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const site = {
  name: 'Jafar Olawale',
  url: 'https://jafar-olawale-portfolio.vercel.app',
  title: 'Jafar Olawale · Business, Property & Technology',
  description:
    'Jafar Olawale works across business, property and technology, turning curious ideas into useful ventures, products and experiences.',
  email: 'jfolawaley@gmail.com',
  location: 'Lagos, Nigeria',
  coordinates: '06°27′N 03°24′E',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jafar-olawale?originalSubdomain=ng' },
    { label: 'GitHub', href: 'https://github.com/4Buckscodes' },
    { label: 'Instagram', href: 'https://www.instagram.com/jafar_olawale/' },
    { label: 'Facebook', href: 'https://www.facebook.com/jf.olawale/' },
  ],
};
