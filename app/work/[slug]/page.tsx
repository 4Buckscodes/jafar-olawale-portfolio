import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

const projects = {
  hamlet: {
    number: '01',
    name: 'HAMLET',
    type: 'PROPERTY TECHNOLOGY',
    status: 'In development',
    summary: 'A shortlet marketplace designed to bring guests, property owners, agents and property managers into one clearer booking experience.',
    context: 'Shortlet discovery and booking can involve fragmented listings, multiple intermediaries and inconsistent guest journeys. HAMLET is being shaped around a unified marketplace experience where listings can be discovered in one place and booking requests follow a consistent process.',
    work: ['Marketplace positioning and product direction', 'Guest-facing listing discovery and booking request journey', 'Partner model for owners, agents and property managers', 'Exploration of external listing API integration and cached inventory', 'Admin and operational workflows'],
    next: 'Continue validating supply, improve listing quality and verification, and complete the booking and partner workflows before scaling the marketplace.',
    stage: 'Product in development',
    tags: ['Shortlets', 'Marketplace', 'Property operations', 'Product development'],
    link: 'https://hamlet.rest'
  },
  'abundance-abode': {
    number: '02',
    name: 'Abundance Abode Realty',
    type: 'REAL ESTATE',
    status: 'Business platform',
    summary: 'A real estate business built around property opportunities, consulting, property management and relationship-led service.',
    context: 'Property decisions require more than matching a person with a listing. Buyers, tenants, investors and owners need clearer information, dependable communication and a professional process.',
    work: ['Real estate consulting and client requirements discovery', 'Property sourcing across selected Nigerian markets', 'Property management and owner relationship development', 'Business identity and service positioning'],
    next: 'Strengthen the operating processes, expand credible property relationships and publish practical property education through Your Property Padi.',
    stage: 'Operating business platform',
    tags: ['Real estate', 'Consulting', 'Property management', 'Nigeria'],
    link: 'https://github.com/4Buckscodes'
  },
  sparklyspace: {
    number: '03',
    name: 'SparklySpace',
    type: 'CLEANING SERVICES & DIGITAL OPERATIONS',
    status: 'Digital project',
    summary: 'A cleaning-services project connecting customer enquiries, booking details and service delivery through a digital experience.',
    context: 'Service businesses need a straightforward way for customers to explain what they need and for operators to organise the work. SparklySpace has been developed around a booking flow that captures cleaning type, location, duration, preferred time and payment information.',
    work: ['Cleaning service website and customer-facing information', 'Booking flow with WhatsApp hand-off', 'Promotion and referral offer planning', 'Service review collection concept with web dashboard'],
    next: 'Improve the review collection workflow and connect customer feedback to service quality and repeat business.',
    stage: 'Digital service project',
    tags: ['Cleaning services', 'Booking flow', 'Customer experience', 'Operations'],
    link: 'https://sparklyspace.vercel.app'
  },
  'mypadi-ai': {
    number: '04',
    name: 'MyPadi AI',
    type: 'PERSONAL AI EXPERIMENT',
    status: 'Experimenting',
    summary: 'A personal assistant experiment exploring local language models, automation and practical AI workflows.',
    context: 'The project grew from an interest in running useful AI tools with greater control over the environment and cost. It includes exploration of local model runtimes and lightweight assistant workflows.',
    work: ['Local model experimentation with Ollama', 'Exploration of small language models and hardware constraints', 'Open-source assistant tooling and workflow experiments'],
    next: 'Keep testing practical use cases, reliability and what can run comfortably on modest hardware.',
    stage: 'Personal experiment',
    tags: ['AI', 'Local models', 'Automation', 'Learning'],
    link: 'https://github.com/4Buckscodes'
  },
  recimatch: {
    number: '05',
    name: 'ReciMatch',
    type: 'DIGITAL PRODUCT CONCEPT',
    status: 'Exploration',
    summary: 'An early product exploration around helping people discover meals and connect recipes with their needs.',
    context: 'The concept is part of a wider interest in building useful digital products. Its user problem, feature set and delivery model still need further validation.',
    work: ['Early product exploration', 'Problem and opportunity framing'],
    next: 'Validate the target user and core problem before committing to a product direction.',
    stage: 'Early concept',
    tags: ['Product thinking', 'Discovery', 'Concept'],
    link: 'https://github.com/4Buckscodes'
  },
  '4buckshub': {
    number: '06',
    name: '4BUCKSHUB',
    type: 'HOUSING + POWER CONCEPT',
    status: 'Concept',
    summary: 'An early concept exploring the intersection of housing access and reliable power solutions.',
    context: 'Housing and energy are connected practical challenges. 4BUCKSHUB explores whether a useful service or business model can address part of that intersection.',
    work: ['Initial concept framing', 'Exploration of housing and power as connected needs'],
    next: 'Research the market, identify a specific customer problem and test whether a viable solution exists.',
    stage: 'Early concept',
    tags: ['Housing', 'Energy', 'Research'],
    link: 'https://github.com/4Buckscodes'
  }
};

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects[slug as keyof typeof projects];
  if (!project) return { title: 'Project not found | Jafar Olawale' };
  return {
    title: `${project.name} | Jafar Olawale`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects[slug as keyof typeof projects];
  if (!project) notFound();

  return (
    <main className="case-page">
      <header className="case-nav">
        <Link href="/" className="wordmark">J<span>O</span>.</Link>
        <Link href="/#work" className="case-back"><ArrowLeft size={14}/> All projects</Link>
      </header>
      <section className="case-hero">
        <p className="eyebrow">{project.number} / {project.type}</p>
        <div className="case-title-row"><h1>{project.name}</h1><span className="case-status">{project.status}</span></div>
        <p className="case-summary">{project.summary}</p>
        <div className="case-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      </section>
      <section className="case-content">
        <div className="case-section"><span>01 / CONTEXT</span><div><h2>Why this exists.</h2><p>{project.context}</p></div></div>
        <div className="case-section"><span>02 / AREAS OF WORK</span><div><h2>What I’m working on.</h2><ul>{project.work.map(item=><li key={item}>{item}</li>)}</ul></div></div>
        <div className="case-section"><span>03 / CURRENT STAGE</span><div><h2>{project.stage}.</h2><p>{project.next}</p></div></div>
      </section>
      <section className="case-bottom"><p className="eyebrow">THE WORK CONTINUES</p><h2>Good ideas need<br/><em>good execution.</em></h2><div className="case-actions"><a className="btn-dark" href={project.link} target="_blank" rel="noreferrer">Explore related link <ArrowUpRight size={15}/></a><Link className="text-link" href="/#work">Back to selected work <ArrowLeft size={14}/></Link></div></section>
      <footer className="case-footer"><Link href="/" className="wordmark">J<span>O</span>.</Link><span>© 2026 JAFAR OLAWALE</span><Link href="/#contact">Get in touch ↗</Link></footer>
    </main>
  );
}
