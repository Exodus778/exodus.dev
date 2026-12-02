import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Atom, Braces, Check, Code2, Database, Gauge, GitBranch, Hammer, LayoutTemplate, MessageCircleQuestion, Plus, Route, Server, Sparkles, Target, Workflow } from 'lucide-react';
import { expertise, process, profile, questions } from './data.js';
import { SectionHeading } from './ui.jsx';

export function TechnologyStrip() {
  return <div className="technology-strip"><div className="section-shell"><p>Crafted across the stack</p><div><span><Atom size={18} />React</span><span><span className="ts-monogram">TS</span>TypeScript</span><span><Server size={17} />Node.js</span><span><Database size={17} />PostgreSQL</span><span><GitBranch size={17} />Git</span></div></div></div>;
}

export function AboutSection() {
  return <section id="about" className="about-section light-section"><div className="section-shell about-layout">
    <div className="about-copy" data-reveal="true"><p className="eyebrow"><span />The developer behind the build</p><h2>Built to look right.<br /><span>Engineered to hold up.</span></h2><p>I work across the full stack, which means the interface and the systems behind it are designed together rather than handed between people. Fewer gaps, fewer surprises, a faster route to something that actually ships.</p><p>Every decision answers to the same question: does this make the product quicker, clearer or cheaper to run a year from now.</p><a className="inline-link" href="#process">See how I work<ArrowUpRight size={17} /></a>{profile.cvUrl && <a className="inline-link about-resume-link" href={profile.cvUrl} target="_blank" rel="noopener noreferrer">View résumé<ArrowUpRight size={17} /></a>}<div className="about-identity"><img src="/images/developer/exodus-avatar.webp" alt="The developer behind EXODUS" width="160" height="205" loading="lazy" /><div><strong>One accountable build.</strong><span>Interface to database.</span></div></div></div>
    <div className="engineering-card" data-reveal="true"><div className="engineering-card-top"><span className="window-dots"><i /><i /><i /></span><span>What sits underneath</span><Code2 size={15} /></div><div className="engineering-card-heading"><span className="engineering-spark"><Sparkles size={18} /></span><h3>Three layers, one owner.</h3><p>The stack most projects split<br />across three contractors.</p></div><div className="architecture-flow">{[[LayoutTemplate, 'Interface', 'What people see and touch', 'React and TypeScript'], [Braces, 'Application', 'The logic that connects it', 'Node.js and APIs'], [Database, 'Data', 'The structure it all rests on', 'SQL and clear models']].map(([Icon, title, copy, tools], index) => <div className="architecture-node" key={title}><span className={`architecture-node-icon node-${index}`}><Icon size={21} /></span><div><h4>{title}</h4><p>{copy}</p></div><span className="architecture-node-tools">{tools}</span><span className="architecture-node-status"><Check size={12} /></span></div>)}</div><div className="engineering-card-footer"><span><i />Designed as one system</span><span>Delivered by one developer<ArrowRight size={13} /></span></div></div>
  </div></section>;
}

const skillIcons = { interface: LayoutTemplate, application: Braces, data: Database, delivery: Workflow };

export function ExpertiseSection() {
  return <section id="expertise" className="expertise-section"><div className="section-shell">
    <SectionHeading eyebrow="What I bring" description="Four areas where the right decision early saves a rebuild later. I take responsibility for all of them.">Every layer,<br /><span>accounted for.</span></SectionHeading>
    <div className="expertise-grid">{expertise.map((item, index) => { const Icon = skillIcons[item.icon]; return <article key={item.title} className="expertise-card" data-reveal="true"><div><span className="expertise-icon"><Icon size={23} strokeWidth={1.6} /></span><small>{String(index + 1).padStart(2, '0')}</small></div><h3>{item.title}</h3><p>{item.description}</p><div className="expertise-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>; })}</div>
  </div></section>;
}

const processIcons = { target: Target, route: Route, hammer: Hammer, gauge: Gauge };

export function ProcessSection() {
  const [open, setOpen] = useState(0);
  return <section id="process" className="process-section light-section"><div className="section-shell">
    <SectionHeading eyebrow="How I work" eyebrowIcon={Workflow} description="Four stages, each one ending in something you can see, review and redirect. No long silences, no surprise invoices.">A clear path from<br /><span>brief to measurable result.</span></SectionHeading>
    <div className="process-grid">{process.map(item => { const Icon = processIcons[item.icon]; return <article key={item.number} data-reveal="true"><span className="process-number"><Icon size={16} strokeWidth={1.8} aria-hidden="true" /></span><h3>{item.title}</h3><p>{item.copy}</p></article>; })}</div>
    <div className="developer-faq"><div data-reveal="true"><p className="eyebrow"><MessageCircleQuestion size={14} strokeWidth={1.9} aria-hidden="true" />Good questions</p><h3>Straight answers,<br /><span>before we begin.</span></h3></div><div className="developer-faq-list">{questions.map((item, index) => <div className={`developer-faq-item ${open === index ? 'is-open' : ''}`} key={item.question}><button type="button" id={`developer-question-${index}`} aria-expanded={open === index} aria-controls={`developer-answer-${index}`} onClick={() => setOpen(open === index ? null : index)}><span>{item.question}</span><Plus size={17} /></button><div className="developer-faq-answer" id={`developer-answer-${index}`} role="region" aria-labelledby={`developer-question-${index}`} aria-hidden={open !== index}><div><p>{item.answer}</p></div></div></div>)}</div></div>
  </div></section>;
}
