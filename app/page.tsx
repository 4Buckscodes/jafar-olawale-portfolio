'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, ArrowRight, Github, Linkedin, Instagram, Facebook, Menu, X, Sparkles, MoveUpRight, Plus } from 'lucide-react';

const work = [
  { id:'01', slug:'hamlet', name:'HAMLET', type:'PROPERTY TECHNOLOGY', status:'IN DEVELOPMENT', category:'Ventures', description:'A shortlet marketplace bringing guests, property owners, agents and managers into one considered booking experience.', tags:['Marketplace','Product strategy','Real estate'], accent:'hamlet', number:'01' },
  { id:'02', slug:'abundance-abode', name:'Abundance Abode Realty', type:'REAL ESTATE', status:'BUSINESS PLATFORM', category:'Ventures', description:'Property opportunities, consulting and services shaped around clearer decisions and dependable relationships.', tags:['Property consulting','Business development'], accent:'abode', number:'02' },
  { id:'03', slug:'sparklyspace', name:'SparklySpace', type:'SERVICE OPERATIONS', status:'DIGITAL PROJECT', category:'Ventures', description:'A cleaning-services experience connecting customer bookings, service delivery and digital operations.', tags:['Service design','Web','Operations'], accent:'sparkly', number:'03' },
  { id:'04', slug:'mypadi-ai', name:'MyPadi AI', type:'PERSONAL AI', status:'EXPERIMENTING', category:'Experiments', description:'A personal assistant experiment exploring local AI models, automation and useful everyday workflows.', tags:['AI','Automation','Learning'], accent:'padi', number:'04' },
  { id:'05', slug:'recimatch', name:'ReciMatch', type:'DIGITAL PRODUCT', status:'EXPLORATION', category:'Experiments', description:'A product concept exploring how people discover meals and connect recipes with their needs.', tags:['Product thinking','Concept'], accent:'reci', number:'05' },
  { id:'06', slug:'4buckshub', name:'4BUCKSHUB', type:'HOUSING + POWER', status:'CONCEPT', category:'Experiments', description:'An early concept exploring the relationship between housing access and reliable power solutions.', tags:['Housing','Energy','Concept'], accent:'bucks', number:'06' },
];

const principles = [
  ['01','Start with people','Understand the real need before reaching for a solution.'],
  ['02','Make it useful','Clarity, craft and function matter more than noise.'],
  ['03','Keep getting better','Build, learn, listen, refine. Repeat.'],
];

const nav = [['About','#about'],['Work','#work'],['Now','#now'],['Contact','#contact']];

export default function Home() {
  const [filter,setFilter] = useState('All');
  const [menuOpen,setMenuOpen] = useState(false);
  const [scroll,setScroll] = useState(0);
  const filtered = work.filter(item => filter === 'All' || item.category === filter);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScroll(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect(); };
  }, []);

  return (
    <main className="experience">
      <div className="reading-progress" style={{transform:`scaleX(${scroll})`}}/>
      <header className="topbar">
        <a href="#top" className="wordmark" aria-label="Jafar Olawale home">J<span>O</span>.</a>
        <nav className="desktop-nav">{nav.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav>
        <a className="top-cta" href="#contact">Start a conversation <ArrowUpRight size={14}/></a>
        <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen?<X/>:<Menu/>}</button>
        {menuOpen && <nav className="mobile-nav">{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}<ArrowUpRight size={14}/></a>)}</nav>}
      </header>

      <section className="hero hero-premium" id="top">
        <div className="hero-grid-lines"/>
        <div className="hero-inner">
          <div className="hero-meta"><span className="availability"><i/> INDEPENDENT THINKER · BUILDER · OPERATOR</span><span className="meta-location">LAGOS, NIGERIA <span className="meta-dot">/</span> 06°27′N 03°24′E</span></div>
          <div className="hero-main">
            <div className="hero-copy">
              <p className="eyebrow hero-kicker">BUSINESS <span>×</span> PROPERTY <span>×</span> TECHNOLOGY</p>
              <h1>Make room<br/>for <em>what’s next.</em></h1>
              <p className="hero-lede">I’m Jafar Olawale. I build businesses, explore technology and help people make more considered property decisions.</p>
              <div className="hero-links"><a className="btn-light" href="#work">Explore my work <ArrowUpRight size={16}/></a><a className="text-link hero-secondary" href="#about">Get to know me <ArrowDownRight size={16}/></a></div>
            </div>
            <div className="hero-art hero-art-premium" aria-label="Abstract sculptural J O monogram">
              <div className="hero-art-glow"/>
              <div className="hero-art-ring ring-a"/><div className="hero-art-ring ring-b"/><div className="hero-art-ring ring-c"/>
              <div className="hero-sculpture"><div className="sculpture-face face-one"/><div className="sculpture-face face-two"/><div className="sculpture-core">J<span>O</span></div></div>
              <div className="art-coordinate">FIG. 001 <span>PERSONAL UNIVERSE</span></div>
              <div className="art-floating-label">IDEAS → IMPACT</div>
            </div>
          </div>
          <div className="hero-bottom"><span>CURIOUS BY DEFAULT. INTENTIONAL BY DESIGN.</span><a href="#about">SCROLL TO DISCOVER <ArrowDown size={13}/></a><span>© 2026</span></div>
        </div>
        <div className="hero-side-index">JO / 001</div>
      </section>

      <section className="manifesto section-pad" id="about">
        <div className="section-label"><span>01 / A LITTLE ABOUT ME</span><span>THE PERSON BEHIND THE PROJECTS</span></div>
        <div className="manifesto-layout">
          <div className="manifesto-statement" data-reveal><p className="eyebrow">A MULTIDISCIPLINARY MIND</p><h2>One curiosity.<br/><em>Many directions.</em></h2></div>
          <div className="manifesto-copy" data-reveal><p className="manifesto-lead">I’m interested in the space between a good idea and something that genuinely makes life better.</p><p>My work spans real estate, entrepreneurship, marketing and digital products. I’m also studying Data Science at the University of Lagos, building the analytical and technical skills to ask better questions and make better decisions.</p><p>I don’t believe curiosity needs to fit neatly inside one job title. I believe it should lead somewhere useful.</p><div className="signature">Jafar Olawale <span>Real estate · Business · Technology</span></div></div>
        </div>
        <div className="discipline-strip discipline-premium" data-reveal><div><span>01</span><strong>Business</strong><small>Ventures & operations</small></div><div><span>02</span><strong>Property</strong><small>People & places</small></div><div><span>03</span><strong>Technology</strong><small>Products & systems</small></div><div><span>04</span><strong>Data</strong><small>Insight & learning</small></div></div>
      </section>

      <section className="work-section section-pad work-premium" id="work">
        <div className="section-label"><span>02 / SELECTED WORK</span><span>THINGS TAKING SHAPE</span></div>
        <div className="work-heading work-heading-premium" data-reveal><h2>Curiosity,<br/><em>made tangible.</em></h2><p>Ventures, experiments and ideas at different stages. Each one is a chance to solve a real problem, learn something new and make the next version better.</p></div>
        <div className="filters" role="group" aria-label="Filter projects">{['All','Ventures','Experiments'].map(x=><button key={x} type="button" aria-pressed={filter===x} className={filter===x?'active':''} onClick={()=>setFilter(x)}>{x}<span>{x==='All'?'06':x==='Ventures'?'03':'03'}</span></button>)}</div>
        <div className="work-grid work-grid-premium">{filtered.map((item,i)=><article className={'work-card work-card-premium '+item.accent} key={item.id} data-reveal style={{transitionDelay:`${i*75}ms`}}>
          <a href={`/work/${item.slug}`} className="project-card-link" aria-label={`Explore ${item.name}`}>
            <div className="card-visual"><span className="card-number">{item.id} / 06</span><div className="visual-mark"><span>{item.name==='Abundance Abode Realty'?'AA':item.name==='SparklySpace'?'S':item.name==='MyPadi AI'?'MP':item.name==='ReciMatch'?'R':item.name==='4BUCKSHUB'?'4B':'H'}</span></div><span className="visual-caption">{item.type}</span><span className="visual-open"><ArrowUpRight size={18}/></span></div>
            <div className="card-content"><div className="card-overline"><span>{item.type}</span><span>{item.status}</span></div><h3>{item.name}</h3><p>{item.description}</p><div className="tag-row">{item.tags.map(t=><span key={t}>{t}</span>)}</div><span className="project-link">Explore project <ArrowUpRight size={14}/></span></div>
          </a>
        </article>)}</div>
        <p className="work-footnote"><Sparkles size={14}/> Still evolving. The process is part of the story.</p>
      </section>

      <section className="now-section section-pad now-premium" id="now">
        <div className="section-label"><span>03 / RIGHT NOW</span><span>THE CURRENT CHAPTER</span></div>
        <div className="now-grid"><div data-reveal><p className="eyebrow">IN PROGRESS</p><h2>Always<br/>becoming<span>.</span></h2><p className="now-intro">A few things have my attention at the moment.</p></div><div className="now-content">
          <div className="now-item" data-reveal><span>01 / BUSINESS</span><div><h3>Building ventures with real-world value.</h3><p>Developing HAMLET and learning what it takes to build a trusted property marketplace.</p></div><Plus size={17}/></div>
          <div className="now-item" data-reveal><span>02 / TECHNOLOGY</span><div><h3>Getting closer to the tools.</h3><p>Exploring software development, APIs, AI workflows and thoughtful digital experiences.</p></div><Plus size={17}/></div>
          <div className="now-item" data-reveal><span>03 / LEARNING</span><div><h3>Strengthening the analytical side.</h3><p>Studying Data Science at the University of Lagos, with a focus on statistics and programming.</p></div><Plus size={17}/></div>
          <div className="now-item" data-reveal><span>04 / PROPERTY</span><div><h3>Making property decisions clearer.</h3><p>Growing Your Property Padi through practical education, client service and relationship-led business development.</p></div><Plus size={17}/></div>
        </div></div>
      </section>

      <section className="principles-section section-pad principles-premium">
        <div className="section-label"><span>04 / THE APPROACH</span><span>HOW I LIKE TO WORK</span></div>
        <div className="principles-intro" data-reveal><h2>Less noise.<br/><em>More meaning.</em></h2><p>Good work is not just what you make. It’s how carefully you think, how well you listen and what you leave better than you found it.</p></div>
        <div className="principles-grid">{principles.map(([n,title,desc])=><article key={n} data-reveal><span>{n}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>

      <section className="contact-section contact-premium" id="contact">
        <div className="contact-top"><span>05 / THE NEXT CONVERSATION</span><span>LAGOS · WORKING EVERYWHERE</span></div>
        <div className="contact-main" data-reveal><p className="eyebrow">GOOD THINGS START WITH A CONVERSATION</p><h2>Have something<br/><em>in mind?</em></h2><p className="contact-description">A thoughtful introduction, a property conversation, a collaboration or simply an interesting idea. My inbox is open through the channels below.</p><div className="contact-actions"><a href="https://www.linkedin.com/in/jafar-olawale?originalSubdomain=ng" target="_blank" rel="noreferrer" className="btn-light">Connect on LinkedIn <Linkedin size={16}/></a><a href="https://github.com/4Buckscodes" target="_blank" rel="noreferrer" className="contact-repo">GitHub <Github size={15}/></a><a href="https://www.facebook.com/jf.olawale/" target="_blank" rel="noreferrer" className="contact-repo">Facebook <Facebook size={15}/></a><a href="https://www.instagram.com/jafar_olawale/" target="_blank" rel="noreferrer" className="contact-repo">Instagram <Instagram size={15}/></a></div></div>
        <footer className="footer"><a className="wordmark footer-mark" href="#top">J<span>O</span>.</a><span>BUILT WITH CURIOSITY & INTENTION.</span><a href="#top">BACK TO TOP ↑</a><span>© 2026 JAFAR OLAWALE</span></footer>
      </section>
    </main>
  );
}
