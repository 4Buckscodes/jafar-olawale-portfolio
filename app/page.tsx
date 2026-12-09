'use client';

import { ArrowDown, ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

const identities = [
  { n: '01', title: 'Business & ventures', desc: 'Exploring opportunities, shaping business models and building ventures around real needs.' },
  { n: '02', title: 'Real estate', desc: 'Property consulting, market research and technology-enabled property experiences.' },
  { n: '03', title: 'Technology', desc: 'Digital products, software workflows, AI experimentation and practical innovation.' },
  { n: '04', title: 'Data & learning', desc: 'Developing an analytical foundation through Statistics and Data Science.' },
];

const ventures = [
  { n: '01', name: 'HAMLET', type: 'Property technology · In development', desc: 'A shortlet marketplace concept connecting guests, property owners, agents and property managers. Work spans product planning, marketplace workflows, partner acquisition and technology integration.', stage: 'Product development' },
  { n: '02', name: 'Abundance Abode Realty', type: 'Real estate · Business', desc: 'A real estate business identity focused on property opportunities, consulting and services in the Nigerian market.', stage: 'Business platform' },
  { n: '03', name: 'SparklySpace', type: 'Services · Digital operations', desc: 'A cleaning services project combining a digital booking experience, customer communication and service operations.', stage: 'Digital project' },
  { n: '04', name: 'Sparkles Laundry', type: 'Consumer services · Business initiative', desc: 'A physical laundry business initiative exploring service delivery, pricing, operational structure and growth.', stage: 'Business development' },
];

const projects = [
  { name: 'MyPadi AI', category: 'Personal AI assistant', status: 'Experimentation' },
  { name: 'ReciMatch', category: 'Culinary platform concept', status: 'Product exploration' },
  { name: 'Enlync', category: 'Digital platform project', status: 'Exploration' },
  { name: 'Zan Elimu', category: 'Education technology', status: 'Project exploration' },
  { name: '4BUCKSHUB', category: 'Housing and power concept', status: 'Concept development' },
];

const journey = [
  { period: 'FOUNDATIONS', title: 'Marketing & creative communication', desc: 'Developed experience and practical interest in freelance marketing, creative design, motion graphics, brand positioning and digital communication.' },
  { period: '2022 →', title: 'Real estate & property consulting', desc: 'Built professional involvement in real estate, property research, client relationships and property opportunities.' },
  { period: 'ONGOING', title: 'Entrepreneurship & business operations', desc: 'Explored and developed physical business initiatives, service models, operational plans and partnership opportunities.' },
  { period: 'ONGOING', title: 'Digital products & technology', desc: 'Worked with web development workflows, product planning, APIs, databases, GitHub and deployment platforms.' },
  { period: 'ACADEMIC', title: 'Data Science & analytical development', desc: 'Studying Data Science through the Department of Statistics at the University of Lagos, with interests in statistics, programming and analytical problem-solving.' },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [showIntro, setShowIntro] = useState(false);
  const categories = ['All', 'AI', 'Platforms', 'Concepts'];
  const filtered = projects.filter((p) => filter === 'All' || (filter === 'AI' && p.name === 'MyPadi AI') || (filter === 'Platforms' && ['ReciMatch','Enlync','Zan Elimu'].includes(p.name)) || (filter === 'Concepts' && p.name === '4BUCKSHUB'));
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="site-shell">
      <header className="wrap nav">
        <a className="brand-mark" href="#home" aria-label="Jafar Olawale home">JO<span style={{color:'var(--gold)'}}>.</span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">ABOUT</a><a href="#ventures">VENTURES</a><a href="#projects">PROJECTS</a><a href="#journey">JOURNEY</a><a href="#contact">CONTACT</a>
        </nav>
        <button className="button-ghost" style={{padding:'10px 13px'}} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={16}/> : <Menu size={16}/>} <span style={{fontSize:9}}>MENU</span></button>
        {menuOpen && <div style={{position:'absolute',right:0,top:70,background:'#1c2a32',border:'1px solid rgba(255,255,255,.16)',padding:18,minWidth:190,display:'grid',gap:16,zIndex:30}}>{[['About','#about'],['Ventures','#ventures'],['Projects','#projects'],['Journey','#journey'],['Contact','#contact']].map(([label,href])=><a key={href} href={href} onClick={closeMenu} style={{fontSize:12,color:'#e9e7df'}}>{label} ↗</a>)}</div>}
      </header>

      <section className="wrap hero" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow reveal" style={{color:'var(--gold)'}}>ENTREPRENEUR · BUSINESS BUILDER · TECHNOLOGY ENTHUSIAST</div>
            <h1 className="display hero-title reveal delay-1">Building ideas<br/><span className="line-two serif">into opportunities.</span></h1>
            <p className="hero-description reveal delay-2">I’m Jafar Olawale. I work across business, real estate and technology, exploring opportunities and developing solutions that connect ideas with real-world needs.</p>
            <div className="hero-actions reveal delay-3">
              <a className="button-primary" href="#ventures">Explore my work <ArrowUpRight size={14}/></a>
              <a className="button-ghost" href="#about">A little about me <ArrowDownRight size={14}/></a>
            </div>
          </div>
          <div className="portrait-stage reveal delay-2" aria-label="Portrait placeholder for Jafar Olawale">
            <div className="orbit"/><div className="portrait-frame"><div className="portrait-inner"><div className="portrait-caption"><span>Jafar Olawale</span><span>Profile / 001</span></div></div></div>
            <div style={{position:'absolute',right:0,top:'14%',writingMode:'vertical-rl',fontFamily:'DM Mono',fontSize:9,letterSpacing:'.15em',color:'#a7b0b2'}}>LAGOS · NIGERIA</div>
          </div>
        </div>
        <div className="hero-bottom"><span>Think strategically. Build intentionally.</span><a href="#about" className="scroll-cue"><span>Scroll to explore</span><ArrowDown size={14}/></a><span>INDEPENDENT / 2026</span></div>
      </section>

      <section className="section-light" id="about">
        <div className="wrap">
          <div className="section-kicker eyebrow">01 / THE PERSON BEHIND THE WORK</div>
          <h2 className="section-heading">Different interests.<br/><span className="serif">One continuous journey.</span></h2>
          <p className="section-intro">I’m interested in how ideas become useful businesses. My work and learning sit across entrepreneurship, property, technology, marketing and data. I enjoy understanding a problem, exploring what is possible and working through the steps required to make something real.</p>
          <div className="identity-grid">{identities.map((item)=><article className="identity-card" key={item.n}><span className="identity-number">{item.n} / FOCUS</span><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:20,marginTop:36,flexWrap:'wrap'}}><span className="eyebrow" style={{color:'#8b7656'}}>CURIOUS BY NATURE. PRACTICAL BY INTENTION.</span><button className="button-ghost" style={{color:'var(--ink)',borderColor:'#b8b7b0'}} onClick={()=>setShowIntro(!showIntro)}>{showIntro ? 'Close introduction' : 'Read a little more'} <ArrowDownDownArrow/></button></div>
          {showIntro && <div style={{maxWidth:700,marginTop:24,padding:25,borderLeft:'2px solid var(--gold)',background:'#e8e6df',color:'#465158',fontSize:14,lineHeight:1.9}}>My journey has not followed one straight professional path. It has moved through creative work, property, business development and technology. I see that range as an opportunity to connect perspectives: understanding customers, thinking about operations, exploring digital tools and learning how data can improve decisions. I value integrity, continuous learning, meaningful relationships and execution that can stand up to scrutiny.</div>}
        </div>
      </section>

      <section className="section-dark" id="ventures">
        <div className="wrap">
          <div className="section-kicker eyebrow">02 / BUSINESS & VENTURES</div>
          <h2 className="section-heading">Ideas are interesting.<br/><span className="serif">Building is the work.</span></h2>
          <p className="journey-copy" style={{maxWidth:600}}>A selection of businesses and initiatives I’m involved in exploring or developing. Each has a different stage, role and set of lessons. I distinguish active operations from concepts and projects in development.</p>
          <div className="venture-grid">{ventures.map((v)=><article className="venture-card" data-index={v.n} key={v.name}><div className="venture-meta"><span>{v.type}</span><span>{v.n}</span></div><div><h3>{v.name}</h3><p>{v.desc}</p></div><div className="card-foot"><span>{v.stage}</span><ArrowUpRight size={17}/></div></article>)}</div>
        </div>
      </section>

      <section className="section-light" id="projects">
        <div className="wrap">
          <div className="section-kicker eyebrow">03 / SELECTED PROJECTS</div>
          <h2 className="section-heading">Experiments, products<br/><span className="serif">& things in progress.</span></h2>
          <p className="section-intro">Not every idea is a launched product. This is a transparent snapshot of digital projects and explorations, with room to add case studies and evidence as the work develops.</p>
          <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:35}}>{categories.map((c)=><button key={c} onClick={()=>setFilter(c)} className={filter===c?'button-primary':'button-ghost'} style={filter===c?{padding:'10px 14px'}:{padding:'10px 14px',color:'var(--ink)',borderColor:'#c4c2b9'}}>{c}</button>)}</div>
          <div className="project-list">{filtered.map((p,i)=><article className="project-row" key={p.name}><span className="project-index">0{i+1}</span><div><h3>{p.name}</h3><p>{p.category}</p></div><span className="project-status">{p.status}</span><ArrowUpRight size={17}/></article>)}</div>
        </div>
      </section>

      <section className="section-dark" id="journey">
        <div className="wrap">
          <div className="section-kicker eyebrow">04 / PROFESSIONAL JOURNEY</div>
          <h2 className="section-heading">Learning across fields.<br/><span className="serif">Growing through practice.</span></h2>
          <div className="journey-grid"><div><p className="journey-copy">My professional development has been shaped by practical business exposure, independent learning, project work and formal education. This timeline is an evolving record, not a claim that every area represents the same level of experience.</p><div style={{marginTop:35,color:'var(--gold)',fontFamily:'DM Mono',fontSize:10,letterSpacing:'.12em'}}>A WORK IN PROGRESS, BY DESIGN.</div></div><div className="timeline">{journey.map((j)=><article className="timeline-item" key={j.title}><span>{j.period}</span><div><h3>{j.title}</h3><p>{j.desc}</p></div></article>)}</div></div>
        </div>
      </section>

      <section className="section-light" id="approach">
        <div className="wrap">
          <div className="section-kicker eyebrow">05 / HOW I APPROACH THE WORK</div>
          <h2 className="section-heading">The principles behind<br/><span className="serif">the projects.</span></h2>
          <div className="principles"><article className="principle"><span>01 / THINK</span><h3>Stay curious.</h3><p>Ask better questions, understand the context and look beyond the obvious answer.</p></article><article className="principle"><span>02 / BUILD</span><h3>Make it useful.</h3><p>Turn ideas into practical systems, products and experiences that solve real problems.</p></article><article className="principle"><span>03 / GROW</span><h3>Keep improving.</h3><p>Learn from evidence, work with good people and make progress deliberately.</p></article></div>
          <div className="contact-panel" id="contact"><div><div className="eyebrow">06 / OPEN TO MEANINGFUL CONNECTIONS</div><h2>Good work begins<br/>with a conversation.</h2></div><a className="button-primary" href="mailto:hello@jafarolawale.com?subject=Professional%20enquiry">Start a conversation <ArrowUpRight size={15}/></a></div>
        </div>
      </section>

      <footer className="wrap footer"><div className="footer-inner"><a className="brand-mark" href="#home">JO<span style={{color:'var(--gold)'}}>.</span></a><small>© 2026 Jafar Olawale · Building ideas into opportunities.</small><a href="#home" className="scroll-cue"><small>BACK TO TOP</small><ArrowUpRight size={14}/></a></div></footer>
    </main>
  );
}

function ArrowDownDownArrow() {
  return <ArrowDownRight size={14}/>;
}
