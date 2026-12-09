'use client';

import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, ArrowRight, Github, Linkedin, Instagram, Facebook, Menu, X, Sparkles, MoveUpRight } from 'lucide-react';

const work = [
  { id:'01', name:'HAMLET', type:'PROPERTY TECHNOLOGY', status:'IN DEVELOPMENT', category:'Ventures', description:'A shortlet marketplace connecting guests with property owners, agents and property managers. Building the marketplace model, partner network and booking experience.', tags:['Marketplace','Product strategy','Real estate'], accent:'hamlet' },
  { id:'02', name:'Abundance Abode Realty', type:'REAL ESTATE', status:'BUSINESS PLATFORM', category:'Ventures', description:'A real estate business focused on property opportunities, consulting and services across the Nigerian market.', tags:['Property consulting','Business development'], accent:'abode' },
  { id:'03', name:'SparklySpace', type:'SERVICE OPERATIONS', status:'DIGITAL PROJECT', category:'Ventures', description:'A cleaning-services project connecting customer bookings, service delivery and digital operations.', tags:['Service design','Web','Operations'], accent:'sparkly' },
  { id:'04', name:'MyPadi AI', type:'PERSONAL AI', status:'EXPERIMENTING', category:'Experiments', description:'A personal assistant experiment exploring local AI models, automation and useful everyday workflows.', tags:['AI','Automation','Learning'], accent:'padi' },
  { id:'05', name:'ReciMatch', type:'DIGITAL PRODUCT', status:'EXPLORATION', category:'Experiments', description:'A product concept exploring how people discover meals and connect recipes with their needs.', tags:['Product thinking','Concept'], accent:'reci' },
  { id:'06', name:'4BUCKSHUB', type:'HOUSING + POWER', status:'CONCEPT', category:'Experiments', description:'An early concept exploring the relationship between housing access and reliable power solutions.', tags:['Housing','Energy','Concept'], accent:'bucks' },
];

const principles = [
  ['01','Understand the problem','Start with people, context and the real constraint. Not the fashionable solution.'],
  ['02','Build with intention','Turn the idea into something useful, testable and clear enough to improve.'],
  ['03','Learn in public','Stay curious, share what works and be honest about what is still being figured out.'],
];

export default function Home() {
  const [filter,setFilter] = useState('All');
  const [menuOpen,setMenuOpen] = useState(false);
  const filtered = work.filter(item => filter === 'All' || item.category === filter);
  const nav = [['About','#about'],['Selected work','#work'],['Now','#now'],['Contact','#contact']];
  return (
    <main>
      <header className="topbar">
        <a href="#top" className="wordmark" aria-label="Jafar Olawale home">J<span>O</span>.</a>
        <nav className="desktop-nav">{nav.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav>
        <a className="top-cta" href="#contact">Let’s connect <ArrowUpRight size={14}/></a>
        <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>{menuOpen?<X/>:<Menu/>}</button>
        {menuOpen && <nav className="mobile-nav">{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}<ArrowUpRight size={14}/></a>)}</nav>}
      </header>

      <section className="hero" id="top">
        <div className="hero-noise"/>
        <div className="hero-inner">
          <div className="hero-meta"><span className="availability"><i/> OPEN TO GOOD IDEAS & GOOD PEOPLE</span><span className="meta-location">LAGOS, NIGERIA · 06°27′N 03°24′E</span></div>
          <div className="hero-main">
            <div className="hero-copy">
              <p className="eyebrow">YOUR PROPERTY PADI · BUILDER · OPERATOR</p>
              <h1>Ideas into<br/><em>impact.</em></h1>
              <p className="hero-lede">I’m Jafar Olawale. A real estate consultant and builder exploring the intersection of <strong>property, business and technology</strong>. I turn practical problems into better services, useful products and meaningful opportunities.</p>
              <div className="hero-links"><a className="btn-dark" href="#work">Explore selected work <ArrowUpRight size={16}/></a><a className="text-link" href="#about">A little about me <ArrowDownRight size={16}/></a></div>
            </div>
            <div className="hero-art" aria-label="Abstract Jafar Olawale monogram artwork">
              <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
              <div className="art-stamp"><span>JO</span><small>IDEAS INTO<br/>OPPORTUNITY</small></div>
              <div className="art-disc"><div className="disc-core">J<span>O</span></div></div>
              <div className="art-side-note">CURIOUS BY DEFAULT<br/>INTENTIONAL BY DESIGN</div>
              <div className="art-index">FIG. 001 / PERSONAL INDEX</div>
            </div>
          </div>
          <div className="hero-bottom"><span>BUSINESS × PROPERTY × TECHNOLOGY</span><a href="#about">SCROLL TO EXPLORE <ArrowDownRight size={14}/></a><span>© 2026</span></div>
        </div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-label"><span>01 / THE PERSON</span><span>PROPERTY · BUSINESS · TECHNOLOGY</span></div>
        <div className="intro-grid">
          <h2>Different interests.<br/><span>Shared direction.</span></h2>
          <div className="intro-body"><p>My work started with people, markets and property. Since 2022, I’ve been building experience in real estate while developing a wider interest in entrepreneurship, digital products and technology.</p><p>Today, I bring those interests together: understanding what people need, spotting practical opportunities and building the relationships and systems that help good ideas move forward.</p><div className="signature">Jafar Olawale <span>— A work in progress, by design.</span></div></div>
        </div>
        <div className="discipline-strip"><div><span>01</span><strong>Business</strong><small>Ventures & operations</small></div><div><span>02</span><strong>Property</strong><small>Real estate & markets</small></div><div><span>03</span><strong>Technology</strong><small>Products & systems</small></div><div><span>04</span><strong>Data</strong><small>Learning & analysis</small></div></div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-label"><span>02 / SELECTED WORK</span><span>IDEAS IN MOTION</span></div>
        <div className="work-heading"><h2>Some things<br/><em>I’m building.</em></h2><p>A living collection of ventures, experiments and ideas. Different stages, different lessons. I’ll keep the distinction clear between what’s operating, what’s being built and what’s still a concept.</p></div>
        <div className="filters" role="group" aria-label="Filter projects">{['All','Ventures','Experiments'].map(x=><button key={x} type="button" aria-pressed={filter===x} className={filter===x?'active':''} onClick={()=>setFilter(x)}>{x}<span>{x==='All'?'06':x==='Ventures'?'03':'03'}</span></button>)}</div>
        <div className="work-grid">{filtered.map(item=><article className={'work-card '+item.accent} key={item.id}>
          <div className="card-visual"><span className="card-number">{item.id} / 06</span><div className="visual-mark"><span>{item.name==='Abundance Abode Realty'?'AA':item.name==='SparklySpace'?'S':item.name==='MyPadi AI'?'MP':item.name==='ReciMatch'?'R':item.name==='4BUCKSHUB'?'4B':'H'}</span></div><span className="visual-caption">{item.type}</span></div>
          <div className="card-content"><div className="card-overline"><span>{item.type}</span><span>{item.status}</span></div><h3>{item.name}</h3><p>{item.description}</p><div className="tag-row">{item.tags.map(t=><span key={t}>{t}</span>)}</div><a className="project-link" href={`/work/${item.id==='01'?'hamlet':item.id==='02'?'abundance-abode':item.id==='03'?'sparklyspace':item.id==='04'?'mypadi-ai':item.id==='05'?'recimatch':'4buckshub'}`}>Explore project <ArrowUpRight size={14}/></a></div>
        </article>)}</div>
        <p className="work-footnote"><Sparkles size={14}/> The work is evolving. More detailed case studies will be added as projects mature.</p>
      </section>

      <section className="now-section section-pad" id="now">
        <div className="section-label"><span>03 / CURRENT CHAPTER</span><span>WHAT HAS MY ATTENTION</span></div>
        <div className="now-grid"><div><p className="eyebrow">RIGHT NOW</p><h2>Learning.<br/><em>Building.</em><br/>Connecting.</h2></div><div className="now-content">
          <div className="now-item"><span>01 / BUSINESS</span><div><h3>Building ventures with real-world value.</h3><p>Developing HAMLET and growing my understanding of property, marketplaces and business operations.</p></div></div>
          <div className="now-item"><span>02 / TECHNOLOGY</span><div><h3>Getting closer to the tools.</h3><p>Exploring software development, APIs, AI workflows and how technology can make services work better.</p></div></div>
          <div className="now-item"><span>03 / LEARNING</span><div><h3>Strengthening the analytical side.</h3><p>Studying Data Science at the University of Lagos and building a stronger foundation in statistics, programming and evidence-led decisions.</p></div></div>
          <div className="now-item"><span>04 / PROPERTY</span><div><h3>Making property decisions clearer.</h3><p>Growing Your Property Padi through practical real estate education, client service and relationship-led business development.</p></div></div>
        </div></div>
      </section>

      <section className="principles-section section-pad">
        <div className="section-label"><span>04 / HOW I THINK</span><span>A FEW WORKING PRINCIPLES</span></div>
        <h2 className="principles-title">Good work is rarely<br/><em>an accident.</em></h2>
        <div className="principles-grid">{principles.map(([n,title,desc])=><article key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-top"><span>05 / THE NEXT CONVERSATION</span><span>LAGOS · WORKING EVERYWHERE</span></div>
        <div className="contact-main"><p className="eyebrow">HAVE A GOOD QUESTION, IDEA OR OPPORTUNITY?</p><h2>Let’s make<br/><em>something matter.</em></h2><div className="contact-actions"><a href="https://www.linkedin.com/in/jafar-olawale?originalSubdomain=ng" target="_blank" rel="noreferrer" className="btn-light">Connect on LinkedIn <Linkedin size={16}/></a><a href="https://github.com/4Buckscodes" target="_blank" rel="noreferrer" className="contact-repo">GitHub <Github size={15}/></a><a href="https://www.facebook.com/jf.olawale/" target="_blank" rel="noreferrer" className="contact-repo">Facebook <Facebook size={15}/></a><a href="https://www.instagram.com/jafar_olawale/" target="_blank" rel="noreferrer" className="contact-repo">Instagram <Instagram size={15}/></a></div><p className="contact-note">For professional conversations, partnerships and property enquiries, connect through LinkedIn.</p></div>
        <footer className="footer"><a className="wordmark footer-mark" href="#top">J<span>O</span>.</a><span>BUILT WITH CURIOSITY & INTENTION.</span><a href="#top">BACK TO TOP ↑</a><span>© 2026 JAFAR OLAWALE</span></footer>
      </section>
    </main>
  );
}
