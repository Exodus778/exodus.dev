import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Code2, Eye, Layers3 } from 'lucide-react';
import { projectData } from './data.js';
import { BrowserFrame } from './Demos.jsx';
import DemoScene from './Demos.jsx';
import { Button, Modal, SectionHeading } from './ui.jsx';
import { useScrollLock } from '../hooks.js';

function ProjectPreview({ project, onOpen }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(0.5);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 960));
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div className={`project-visual visual-${project.id}`} ref={ref}>
    <div className="preview-stage" style={{ transform: `scale(${scale})` }} aria-hidden="true" inert><BrowserFrame domain={project.domain}><DemoScene type={project.id} /></BrowserFrame></div>
    <button type="button" className="project-cover-button" aria-label={`Preview ${project.name}`} onClick={onOpen}><span><Eye size={16} />Explore the concept<ArrowUpRight size={15} /></span></button>
    <span className="project-concept-badge">Portfolio concept</span>
  </div>;
}

function ProjectModal({ project, onClose }) {
  const [tab, setTab] = useState('overview');
  useScrollLock(Boolean(project));
  useEffect(() => { setTab('overview'); }, [project?.id]);
  const title = project ? project.name : 'Project overview';
  return <Modal open={Boolean(project)} onClose={onClose} title={title} className="project-dialog" labelId="project-dialog-title">
    {project && <><div className="project-dialog-nav"><p><span />Portfolio concept</p><div role="tablist" aria-label="Project views">{[['overview', 'Overview', Layers3], ['prototype', 'Interactive preview', Code2]].map(([value, label, Icon]) => <button type="button" key={value} role="tab" tabIndex={tab === value ? 0 : -1} aria-selected={tab === value} aria-controls={`project-panel-${value}`} id={`project-tab-${value}`} onClick={() => setTab(value)} onKeyDown={event => { if (['ArrowLeft', 'ArrowRight'].includes(event.key)) { event.preventDefault(); const next = value === 'overview' ? 'prototype' : 'overview'; setTab(next); document.getElementById(`project-tab-${next}`)?.focus(); } }}><Icon size={15} />{label}</button>)}</div></div>
      {tab === 'overview' ? <div id="project-panel-overview" role="tabpanel" aria-labelledby="project-tab-overview" className="project-overview"><div className="project-overview-heading"><span className="eyebrow">{project.category}</span><h3>{project.tagline}</h3><p>{project.description}</p><div className="project-tech-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><div className="project-overview-grid"><div><span className="case-label">The problem</span><p>{project.challenge}</p><span className="case-label">The approach</span><p>{project.focus}</p></div><div><span className="case-label">Built to achieve</span><ul className="project-targets">{project.targets.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul><span className="case-label">Proposed architecture</span><ul>{project.architecture.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul><p className="architecture-note">Targets are the goals this concept was engineered against. Architecture notes describe a possible production direction, not a connected backend.</p></div></div><div className="project-demo-disclosure"><div><Code2 size={21} /><p>{project.built}<small>This is a frontend concept with local browser state and sample content. It is not a live client service.</small></p></div><Button variant="dark" onClick={() => setTab('prototype')}>Try the prototype</Button></div></div> : <div id="project-panel-prototype" role="tabpanel" aria-labelledby="project-tab-prototype" className="project-prototype"><div className="interactive-demo"><BrowserFrame domain={project.domain}><DemoScene type={project.id} interactive /></BrowserFrame></div><p className="prototype-note"><span />Interactive frontend demo. Sample data stays in your browser.</p></div>}
    </>}
  </Modal>;
}

export default function WorkSection() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const shown = projectData.filter(project => filter === 'All' || project.type === filter);
  return <section className="work-section light-section" id="work"><div className="section-shell">
    <SectionHeading eyebrow="Selected concepts" description="Three product ideas taken from problem statement to working interface. Each one sets a target and is engineered to hit it.">Products with<br /><span>a point to prove.</span></SectionHeading>
    <div className="work-toolbar"><div className="project-filters" role="group" aria-label="Project category filters">{['All', 'Application', 'Commerce', 'Data'].map(label => <button type="button" key={label} aria-pressed={filter === label} className={filter === label ? 'active' : ''} onClick={() => setFilter(label)}>{label === 'All' ? 'All concepts' : label}<span>{label === 'All' ? projectData.length : projectData.filter(project => project.type === label).length}</span></button>)}</div><p><span />Interactive previews. Real working code.</p></div>
    <div className={`projects-grid ${shown.length === 1 ? 'single-project' : ''}`}>{shown.map(project => <article className={`project-card project-${project.id}`} key={project.id}>
      <ProjectPreview project={project} onOpen={() => setActive(project)} />
      <div className="project-card-copy"><div className="project-category-line"><span>{project.category}</span><small>{project.number}</small></div><div className="project-title-line"><h3>{project.name}</h3><button type="button" className="project-open-icon" aria-label={`View ${project.name}`} onClick={() => setActive(project)}><ArrowUpRight size={23} /></button></div><p>{project.description}</p><div className="project-card-bottom"><div className="project-tech-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><button type="button" className="text-button" onClick={() => setActive(project)} aria-label={`Read about ${project.name}`}>View concept<ArrowRight size={15} /></button></div></div>
    </article>)}</div>
    <div className="work-footnote"><Code2 size={17} /><p>Original portfolio concepts. Interactive previews use sample data and local browser storage.</p></div>
  </div><ProjectModal project={active} onClose={() => setActive(null)} /></section>;
}
