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
  | 'ollama'
  | 'firebase'
  | 'mui'
  | 'redux';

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

/** Concrete, verifiable facts and real screens for a live venture platform. */
export type Snapshot = {
  title: string;
  intro: string;
  facts: { value: string; label: string }[];
  screens: CaseScreen[];
  /** Honest limits of the platform as it stands. */
  note?: string;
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
  /** Lighter proof for an operating venture: live facts and real screens. */
  snapshot?: Snapshot;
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
      'A request-to-book shortlet marketplace for Lagos: guests request dates, a partner accepts, and payment only opens for two hours once the stay is confirmed.',
    tags: ['Marketplace', 'Bookings & payments', 'Real estate'],
    image: '/img/projects/hamlet.webp',
    imageAlt:
      'HAMLET search page — “Find your place to belong.” with Lagos area filters and two verified shortlet cards showing nightly prices.',
    stack: ['nextjs', 'react', 'typescript', 'supabase', 'postgresql', 'tailwindcss'],
    context:
      'Shortlet discovery in Lagos is scattered across agents, chat threads and listings that may never have been checked. Guests are asked to pay before availability is confirmed, and addresses and arrival details are often shared before anyone has verified the home. HAMLET is being built the other way round: discover a verified shortlet, send a free request, let the partner accept the dates, and only then pay inside a two-hour window. The exact address stays private until the booking is paid.',
    work: [
      'Request-to-book flow: guests request dates, partners accept, and payment opens for a two-hour window',
      'Verified-only discovery through an approved listings view, with four checks before a stay goes live',
      'Paystack payments confirmed by signature-verified webhooks, with pricing handled server-side',
      'Partner workspace for owners, managers, operators and closing agents, with explicit booking allocations',
      'Admin and operational workflows for listings, bookings and payment reconciliation',
    ],
    stage: 'Product in development',
    next: 'Complete production readiness — live Paystack credentials and webhook verification, a broader set of approved Lagos listings, and legal, privacy and operations sign-off — before opening bookings.',
    link: 'https://hamlet.rest',
    linkLabel: 'Visit HAMLET',
    caseStudy: {
      principle: 'Nothing is charged until a partner confirms the dates.',
      flow: {
        title: 'From request to front door.',
        intro:
          'Four steps built around one rule: a request costs nothing, and payment only opens once a partner has accepted the dates.',
        steps: [
          {
            title: 'Request the shortlet',
            body: 'Pick a shortlet, dates and guest count, then send a request to the partner. Nothing is charged at this point.',
          },
          {
            title: 'The partner confirms',
            body: 'The partner checks the dates and accepts. That opens a two-hour window to pay, with an email reminder 30 minutes before the deadline and one 30-minute extension on request.',
          },
          {
            title: 'Pay inside the account',
            body: 'The guest pays by Paystack from their HAMLET account. The displayed nightly price already includes the guest service fee, and the fee is never added a second time at checkout.',
          },
          {
            title: 'Arrive with the address unlocked',
            body: 'Only a verified payment confirms the stay. The exact address and arrival guide unlock in the account once the booking is paid.',
          },
        ],
      },
      screens: {
        title: 'One request, four checks, one payment.',
        intro:
          'Captured from the public HAMLET site: a live listing, the guest steps, the verification promise and the partner side. The listings shown are early Lagos inventory while the marketplace is still in development.',
        items: [
          {
            src: '/img/projects/hamlet-stay.webp',
            alt: 'HAMLET listing page for Luxury 2Bedroom Apartment for Short and Long Stay in Ikate, Lagos — ₦234,000 per night, fees included, with a photo gallery and a Check dates button.',
            format: 'wide',
            figure: '02',
            label: 'A listing, priced with fees included',
            caption:
              'Each stay page leads with the home, the nightly price with fees included and one action: check dates. No payment is taken until a partner accepts the request.',
            width: 1440,
            height: 900,
          },
          {
            src: '/img/projects/hamlet-how.webp',
            alt: 'HAMLET how-it-works page on a phone: “Booked clearly. Paid only when confirmed.” followed by step 01, request the shortlet — nothing is charged at this point.',
            format: 'phone',
            figure: '03',
            label: 'Request, confirm, pay, arrive',
            caption:
              'The public steps match the booking state machine: a request is free, the partner’s acceptance starts the two-hour payment window, and payment confirms the stay.',
            width: 720,
            height: 1350,
          },
          {
            src: '/img/projects/hamlet-safety.webp',
            alt: 'HAMLET safety page on a phone: “Four-pillar verification.” with cards for Ownership, Identity, Authority to list and Physical inspection.',
            format: 'phone',
            figure: '04',
            label: 'Four-pillar verification',
            caption:
              'A listing goes live only after ownership, identity, authority to list and a physical inspection are checked. Only approved inventory is exposed to public discovery.',
            width: 720,
            height: 1350,
          },
          {
            src: '/img/projects/hamlet-partner.webp',
            alt: 'HAMLET partner page on a phone: “List your Lagos stay. Verified, then booked.” with a Create partner account button and the first partner steps.',
            format: 'phone',
            figure: '05',
            label: 'The partner side',
            caption:
              'Owners, managers, operators and closing agents create a workspace, add a listing and wait for verification. Guests request; partners accept.',
            width: 720,
            height: 1350,
          },
        ],
      },
      guarantees: {
        title: 'Rules the booking cannot skip.',
        intro:
          'The promises on the public site are tied to code paths: booking states, an approved-only listings view, one pricing authority and a verified payment webhook.',
        items: [
          {
            rule: 'A request is never a charge',
            how: 'A booking starts in a request state. The payment window opens only after the partner accepts, so unavailable dates never take a guest’s money.',
          },
          {
            rule: 'Only approved listings are public',
            how: 'Public search, share cards and the sitemap read from an approved-only public_properties view, so unverified or pending listings cannot appear.',
          },
          {
            rule: 'Payment is confirmed server-side',
            how: 'The Paystack webhook recomputes the HMAC signature and rejects anything unsigned or forged. Returning from checkout never marks a booking paid on its own.',
          },
          {
            rule: 'The price is calculated once',
            how: 'The 20% guest service fee is built into the displayed nightly price by one server-side pricing module; checkout cannot add it a second time.',
          },
          {
            rule: 'The address waits for payment',
            how: 'The exact address, gate codes and arrival guide stay hidden until a confirmed, paid booking — not on request and not on acceptance.',
          },
          {
            rule: 'Every partner share is explicit',
            how: 'Confirmed bookings record fixed shares of the owner’s accommodation rate: 10% closing agent, 2.5% eligible referrer, 5% HAMLET (7.5% with no referrer) and a 2.5% payment reserve.',
          },
        ],
      },
      note: 'Honest limits: HAMLET is in development. The public site currently shows two early Lagos listings; the booking and payment path is built but not yet open for production. Launch waits on live Paystack credentials and webhook verification, a broader set of approved real listings, and legal, privacy and operations sign-off. The screens above show early inventory, not a marketplace running at scale.',
    },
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
      'A client-first property brokerage for Nigeria, with live listings, practical buying guides and a consultation funnel running behind a public platform and admin console.',
    tags: ['Property brokerage', 'Advisory', 'Web platform'],
    image: '/img/projects/abundance.webp',
    imageAlt:
      'Abundance Abodes homepage — “Property That Builds Abundance.” beside an illustration of a house and a note that titles, surveys and documents are checked on every listing.',
    stack: ['nextjs', 'react', 'typescript', 'tailwindcss', 'vercel'],
    context:
      'Property decisions require more than matching a person with a listing. Buyers, sellers, developers and diaspora investors need verified information, clear documentation status and a process they can follow from wherever they are. Abundance Abodes is both the brokerage and the platform behind that process: public listings and guides up front, consultation and admin workflows behind.',
    work: [
      'Live property pages with prices, specs, location, features and documentation status',
      'Buyer, seller and developer journeys, plus a due-diligence guide and FAQ',
      'Practical guides on land documents and Ibeju-Lekki investing',
      'Admin console for properties, enquiries and site content',
      'Business identity, service positioning and the public platform',
    ],
    stage: 'Operating business platform',
    next: 'Keep listings and documentation status current, follow up every consultation enquiry, and finish the email delivery step already flagged on the consultation form.',
    link: 'https://abundance-abodes.vercel.app',
    linkLabel: 'Visit Abundance Abodes',
    snapshot: {
      title: 'The platform, as it stands.',
      intro:
        'Not a mock-up: the public site carries real inventory, guides and a consultation funnel, with an admin console behind it for properties, enquiries and content.',
      facts: [
        { value: '10', label: 'live property pages — 6 homes and 4 plots' },
        { value: '3', label: 'published guides on land documents and buying in Lagos' },
        { value: '4', label: 'client paths: buyers, sellers, developers and due diligence' },
        { value: 'Next 15', label: 'App Router, TypeScript and Tailwind v4 on Vercel' },
      ],
      screens: [
        {
          src: '/img/projects/abundance-listings.webp',
          alt: 'Abundance Abodes properties page — “Verified Properties” with filters for All Properties (10), Homes (6) and Land (4), and listing cards showing prices in naira.',
          format: 'wide',
          figure: '02',
          label: 'Ten verified listings',
          caption:
            'Homes and land are filtered separately, and every card carries a price, location and key specs before the detail page opens.',
          width: 1440,
          height: 900,
        },
        {
          src: '/img/projects/abundance-crest.webp',
          alt: 'The Crest — 4 Bedroom Duplex listing on a phone: For Sale, Available, Featured, Lekki Phase 1, Lagos, ₦185,000,000, and a Book a Consultation button.',
          format: 'phone',
          figure: '03',
          label: 'A listing, with documentation on show',
          caption:
            'The Crest page leads with price and location, then photos, features and a documentation status section before the consultation ask.',
          width: 720,
          height: 1350,
        },
        {
          src: '/img/projects/abundance-consultation.webp',
          alt: 'Abundance Abodes consultation page — “Book Your Free Property Consultation” beside a request form noting that email delivery is being finalised while submissions are still recorded.',
          format: 'wide',
          figure: '04',
          label: 'From browsing to a booked call',
          caption:
            'The consultation form records each request for the team to follow up. The site flags that email delivery is still being finalised — a gap I would rather show than hide.',
          width: 1440,
          height: 900,
        },
      ],
      note: 'Honest limits: the consultation form is live, but the site itself notes that email delivery is still being finalised; submissions are recorded for manual follow-up. The inventory is the brokerage’s own published list, not a public multiple-listing feed.',
    },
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
      'A cleaning-services platform for Bournemouth, Poole and Christchurch: service pages, a postcode-aware quote wizard and an admin calendar behind the bookings.',
    tags: ['Service operations', 'Local business', 'Web platform'],
    image: '/img/projects/sparkly.webp',
    imageAlt:
      'Sparkly Space homepage — “We Clean, So You Can Focus on What Matters.” beside a freshly cleaned kitchen.',
    stack: ['nextjs', 'react', 'typescript', 'tailwindcss', 'supabase', 'zod', 'vercel'],
    context:
      'A local cleaning business needs two things from its website: a clear path from “I need a cleaner” to a useful quote, and a reliable record of the job once it is booked. Sparkly Space is the live UK site for a cleaning team in Bournemouth, Poole and Christchurch — services and local guides up front, a four-step quote wizard that checks the postcode, and an admin calendar and job-photo area for the team.',
    work: [
      'Service pages with scope, guide pricing and quote-only flags where a fixed price does not fit',
      'Four-step quote wizard with BH1–BH23 postcode validation, schedule, extras and contact capture',
      'WhatsApp and email handoff that packages each enquiry into a formatted summary for the team',
      'Admin calendar with Google Calendar and iCal feed, plus job-photo upload and review roles',
      'Town pages for Bournemouth, Poole and Christchurch, a landlords page and a guide library',
    ],
    stage: 'Live digital project',
    next: 'Carry each confirmed quote through the admin calendar as volume grows, and tighten the handoff between the wizard summary and the stored booking record.',
    link: 'https://sparklyspace.vercel.app',
    linkLabel: 'Visit Sparkly Space',
    snapshot: {
      title: 'A local service, run on its own rails.',
      intro:
        'The site is more than a brochure: services, town pages and guides feed a quote wizard that packages every enquiry, with an admin area for the calendar and job photos.',
      facts: [
        { value: '6', label: 'cleaning services, from residential to end of tenancy and offices' },
        { value: '3', label: 'town pages — Bournemouth, Poole and Christchurch' },
        { value: 'BH1–BH23', label: 'postcode coverage checked in the quote wizard' },
        { value: 'Next 16', label: 'React 19, TypeScript, Tailwind v4, Supabase and Vercel Analytics' },
      ],
      screens: [
        {
          src: '/img/projects/sparkly-quote.webp',
          alt: 'Sparkly Space quote page — “Request a Personalised Cleaning Quote” above a four-step enquiry wizard with residential cleaning selected and guide prices from £60.',
          format: 'wide',
          figure: '02',
          label: 'The quote wizard',
          caption:
            'The wizard asks for service, postcode, property size and schedule, then packages the answers into a summary for WhatsApp or email. Guide prices are shown, and quote-only services say so.',
          width: 1440,
          height: 900,
        },
        {
          src: '/img/projects/sparkly-bournemouth.webp',
          alt: 'Sparkly Space Bournemouth page — “Cleaning Services in Bournemouth” covering BH1–BH11 with a Request a Quote button and local service sections.',
          format: 'wide',
          figure: '03',
          label: 'A town page that does local work',
          caption:
            'Bournemouth, Poole and Christchurch each have a page with areas covered, service links, guides and FAQs, linked from the main navigation and footer.',
          width: 1440,
          height: 900,
        },
        {
          src: '/img/projects/sparkly-services.webp',
          alt: 'Sparkly Space services page on a phone: “Our Cleaning Services” with a Residential Cleaning card and a cleaned kitchen photo.',
          format: 'phone',
          figure: '04',
          label: 'Services that fit the job',
          caption:
            'Services range from regular residential cleans to deep cleans, end of tenancy, Airbnb turnarounds and offices; fixed-price and quote-only modules are flagged separately.',
          width: 720,
          height: 1350,
        },
      ],
      note: 'Honest limits: quotes are confirmed by the team over WhatsApp or email rather than paid online, so there is no card checkout and no online payment. The admin calendar and photo tools depend on Supabase and admin credentials being configured.',
    },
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
      'A personal assistant experiment: how much of a genuinely useful everyday assistant can run on your own machine, privately, with Ollama.',
    tags: ['AI', 'Local-first', 'Learning'],
    image: '/img/projects/mypadi-ai.webp',
    imageAlt: 'MyPadi AI cover — “MyPadi AI.” with an orb motif and an Ollama stack line.',
    stack: ['ollama'],
    context:
      '“Padi” is Nigerian pidgin for friend. MyPadi AI started from a simple question: how much of a useful everyday assistant can run on your own machine, with your notes and documents staying there and no per-request bill? The experiment sits between cloud assistants that are capable but rented, and local models that are private but need the right tooling around them to be genuinely handy.',
    work: [
      'Local model experiments with Ollama: pulling, prompting and comparing small open models',
      'Testing what runs comfortably on modest hardware — answer quality, speed and memory limits',
      'Lightweight assistant workflows: prompts, context files and small automations for everyday tasks',
      'Mapping where a local model is good enough, and where it is not',
    ],
    stage: 'Personal experiment',
    next: 'Test a handful of real daily workflows end to end, measure where local models hold up, and keep the setup light enough to run on ordinary hardware.',
    exploration: {
      heading: 'What does a private assistant need to be useful?',
      intro:
        'A local model is only one part of the answer. The experiment is about the layer around it: what makes a model running on your own laptop genuinely handy, without pretending to be a cloud service.',
      points: [
        {
          title: 'Privacy by default, not as a setting',
          body: 'If the model runs on the machine, notes, drafts and documents never have to leave it. The question is whether that convenience is worth the trade in raw capability — and for which tasks it clearly is.',
        },
        {
          title: 'Modest hardware, honest limits',
          body: 'Small models have to fit in ordinary memory and answer in reasonable time. Part of the work is mapping which tasks stay comfortable on a modest machine and which ones need something larger.',
        },
        {
          title: 'Useful over impressive',
          body: 'Drafting, summarising, rewriting, answering questions from a folder of notes: the value is everyday reliability, not benchmark scores. Prompts and simple automation matter as much as the model itself.',
        },
        {
          title: 'Where the cloud still wins',
          body: 'Knowing the boundary is part of the point. Some requests deserve a frontier model; a local assistant is at its best when it does the small, frequent, private work well.',
        },
      ],
    },
  },
  {
    slug: 'recimatch',
    number: '06',
    name: 'ReciMatch',
    initials: 'R',
    type: 'Recipe platform',
    status: 'Live',
    category: 'Ventures',
    summary:
      'A live recipe platform that starts with what is already in the kitchen: search by the ingredients on hand or by food name, then browse, save and cook from a community catalogue.',
    tags: ['Food', 'Recipe discovery', 'Community'],
    image: '/img/projects/recimatch.webp',
    imageAlt:
      'ReciMatch homepage — “Search Recipe By Food Name” with a switch between ingredient and food-name search, a search field and six popular collections.',
    stack: ['react', 'mui', 'redux', 'firebase', 'vercel'],
    context:
      'Most recipe apps start with the decision already made: you know the dish you want, and you go looking for it. ReciMatch starts from the other direction. A person can search by the ingredients already in the kitchen or by a food name, move through collections such as rice, beans, smoothies, pastries and soups, and save recipes from a community catalogue to cook later. The landing page and FAQ are public; the recipe app itself opens after Google sign-in.',
    work: [
      'Ingredient-first and food-name search modes on the public landing page',
      'Six popular collections, from rice and beans to smoothies, pastries and soups',
      'Google sign-in through Firebase Authentication, with the recipe app behind an account',
      'Signed-in recipe catalogue with category browsing, recipe detail pages, saved recipes and notifications',
      'Contributor mode: a creator dashboard for adding recipes, editing a contributor profile and reading recipe analytics',
      'Installable PWA shell with Material UI, Redux state, Firestore and Firebase Storage behind it',
    ],
    stage: 'Live web app',
    next: 'Keep the catalogue and contributor tools stocked with real recipes and cooks, then tighten the path from an ingredient search to a saved, cooked meal.',
    link: 'https://recimatch.vercel.app',
    linkLabel: 'Visit ReciMatch',
    snapshot: {
      title: 'The product, now live.',
      intro:
        'ReciMatch is no longer a paper concept. Its public site is live, with ingredient and food-name search, six collections and an open FAQ; the recipe app itself opens after a single Google sign-in.',
      facts: [
        { value: '2', label: 'search modes — by the ingredients you have, or by food name' },
        { value: '6', label: 'popular collections: rice, beans, smoothies, pastries, soups and others' },
        { value: 'Google', label: 'sign-in in front of the recipe app, through Firebase Authentication' },
        { value: 'React', label: 'Material UI, Redux and Firebase, shipped on Vercel' },
      ],
      screens: [
        {
          src: '/img/projects/recimatch-signin.webp',
          alt: 'ReciMatch homepage with a “Sign in to continue” dialog and a Google sign-in button over the search screen.',
          format: 'wide',
          figure: '02',
          label: 'A single sign-in gate',
          caption:
            'Any search or collection opens one Google sign-in step. The recipe catalogue, saved recipes and contributor tools sit behind it.',
          width: 1440,
          height: 900,
        },
        {
          src: '/img/projects/recimatch-faq.webp',
          alt: 'ReciMatch FAQ page — “Frequently asked questions” with “What is ReciMatch?” expanded to describe a community-driven web app for discovering, sharing and creating recipes, beside a support form.',
          format: 'wide',
          figure: '03',
          label: 'A public FAQ and support form',
          caption:
            'The FAQ describes ReciMatch as a community-driven web app for discovering, sharing and creating recipes, with suggestions based on the ingredients a cook has. The support form sits beside the same questions.',
          width: 1440,
          height: 900,
        },
        {
          src: '/img/projects/recimatch-mobile.webp',
          alt: 'ReciMatch homepage on a phone — “Search Recipe By Food Name”, the ingredient and food-name switch, a search field and the six popular collections.',
          format: 'phone',
          figure: '04',
          label: 'Search and collections on a phone',
          caption:
            'On a phone the whole entry point fits on the first screen: the animated search headline, the mode switch, the search field and six collections.',
          width: 780,
          height: 1688,
        },
      ],
      note: 'Honest limits: the landing page and FAQ are public, but starting a search asks for Google sign-in before the recipe catalogue opens, so the signed-in app and contributor dashboard sit behind that gate. Some secondary public pages still carry placeholder copy from the starter theme — the About page, for instance, still shows demo text and stock team names.',
    },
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
      'An early concept that treats housing and reliable power as one need: homes that are liveable, rentable and properly powered from day one.',
    tags: ['Housing', 'Energy', 'Concept'],
    image: '/img/projects/4buckshub.webp',
    imageAlt: '4BUCKSHUB cover — “4BucksHub.” with a line drawing of a house and a bolt.',
    stack: [],
    context:
      'In much of Nigeria a house is not finished when the keys are handed over — power is a second problem to solve, and often the more expensive one. Generators, inverters, solar and fuel quietly add to the real cost of a home for tenants and owners alike. 4BUCKSHUB is an early concept asking whether housing and reliable power can be offered through one service or business model instead of two.',
    work: [
      'Initial concept framing',
      'Exploring housing and power as a single customer need rather than two industries',
      'Sketching what a combined offer could look like: a home with a dependable power arrangement built in',
      'Identifying who feels the problem most sharply — tenants, landlords, shortlet hosts or developers',
    ],
    stage: 'Early concept',
    next: 'Research the market, talk to a specific set of customers and test whether a combined housing-and-power offer is a real business or only a tidy idea.',
    exploration: {
      heading: 'What the concept still has to prove.',
      intro:
        '4BUCKSHUB is the earliest idea on this list. Before anything is built, it has to survive a few plain questions.',
      points: [
        {
          title: 'Who is the customer?',
          body: 'A tenant paying a separate electricity bill, a landlord protecting rent, a shortlet host whose reviews depend on steady power: the problem looks different from each seat, and a first version can only serve one.',
        },
        {
          title: 'Which half leads?',
          body: 'Housing access or reliable power? Whichever brings the customer in decides what the business is. The concept only works if one side makes the other easier to sell.',
        },
        {
          title: 'The money is already being spent',
          body: 'Fuel, inverters, generators and service charges are a real monthly budget. The question is whether a combined service can beat that spend and still make a margin.',
        },
        {
          title: 'What “reliable” has to mean',
          body: 'Where power is expected to be unreliable, trust is built on very specific promises. The test is whether those promises can be made honestly and kept at a sensible cost.',
        },
      ],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const site = {
  name: 'Jafar Olawale',
  fullName: 'Jafar Olawale Abdul-Rasheed',
  surname: 'Abdul-Rasheed',
  role: 'Entrepreneur, business builder and technology enthusiast',
  url: 'https://jafar-olawale-portfolio.vercel.app',
  title: 'Jafar Olawale · Business, Property & Technology',
  description:
    'Jafar Olawale works across business, property and technology, turning curious ideas into useful ventures, products and experiences.',
  email: 'jfolawaley@gmail.com',
  location: 'Lagos, Nigeria',
  coordinates: '06°27′N 03°24′E',
  cv: '/cv/jafar-olawale-cv.pdf',
  cvFilename: 'Jafar-Olawale-Abdul-Rasheed-CV.pdf',
  keywords: [
    'Jafar Olawale',
    'Jafar Olawale Abdul-Rasheed',
    'Jafar Abdul-Rasheed',
    'Jafar Olawale portfolio',
    'Jafar Olawale Lagos',
    'entrepreneur Nigeria',
    'business builder',
    'real estate Nigeria',
    'property advisory Lagos',
    'property brokerage Nigeria',
    'Kautions',
    'HAMLET shortlets',
    'Abundance Abodes',
    'SparklySpace',
    'MyPadi AI',
    'ReciMatch',
    '4BUCKSHUB',
    'Data Science University of Lagos',
  ],
  knowsAbout: [
    'Real estate',
    'Property advisory',
    'Entrepreneurship',
    'Business development',
    'Technology',
    'Web development',
    'Digital products',
    'Data science',
    'Artificial intelligence',
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jafar-olawale?originalSubdomain=ng' },
    { label: 'GitHub', href: 'https://github.com/4Buckscodes' },
    { label: 'Instagram', href: 'https://www.instagram.com/jafar_olawale/' },
    { label: 'Facebook', href: 'https://www.facebook.com/jf.olawale/' },
  ],
};
