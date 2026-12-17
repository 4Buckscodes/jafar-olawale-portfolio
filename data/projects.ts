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
