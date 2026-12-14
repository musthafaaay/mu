import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import useSectionReveal from '../hooks/useSectionReveal.js';
import { categories, projects } from '../data.js';

function ProjectCard({ project, onOpen }) {
  return (
    <button className={`project-card ${project.className}`} type="button" onClick={() => onOpen(project)} aria-label={`Open project ${project.title}`}>
      <div className="project-image-wrap" data-image-reveal>
        <img src={project.image} alt={`${project.title} thumbnail`} loading="lazy" />
        <div className="project-image-shade" />
        <span className="project-image-index">PROJECT / {project.id}</span>
        <span className="project-open"><ArrowUpRight size={19} /></span>
        <span className="project-image-caption">{project.video ? 'VIDEO PROJECT · OPEN TO VIEW' : 'REPLACE WITH PROJECT MEDIA'}</span>
      </div>
      <div className="project-card-info">
        <div><span className="project-category">{project.category} <i>·</i> {project.year}</span><h3 data-reveal="words">{project.title}</h3><p data-fade>{project.description}</p></div>
        <ArrowDownRight className="project-card-arrow" size={19} />
      </div>
    </button>
  );
}

function ProjectModal({ project, onClose }) {
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    window.__portfolioLenis?.stop();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
      window.__portfolioLenis?.start();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="project-modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
          <motion.div className={`project-modal${project.video ? ' project-modal-video' : ''}`} role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={reduceMotion ? false : { y: 36, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={reduceMotion ? { opacity: 0 } : { y: 24, opacity: 0, scale: 0.985 }} transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <div className="modal-topline"><span><span className="eyebrow-line" /> PROJECT / {project.id}</span><button type="button" aria-label="Close project preview" onClick={onClose}><X size={19} /></button></div>
            <div className="modal-image">{project.video ? <video src={project.video} poster={project.image} controls playsInline /> : <img src={project.image} alt="" />}<span>{project.video ? 'PROJECT FILM' : 'MEDIA PLACEHOLDER — ADD YOUR IMAGE OR VIDEO'}</span></div>
            <div className="modal-copy"><div><span className="project-category">{project.category} <i>·</i> {project.year}</span><h2 id="modal-title">{project.title}</h2></div><div><p>{project.description}</p><span className="modal-deliverables">{project.deliverables}</span></div></div>
            <button className="modal-close-link" type="button" onClick={onClose}><ArrowLeft size={15} /> Back to selected work</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const [filter, setFilter] = useState('All work');
  const [selected, setSelected] = useState(null);
  const reduceMotion = useReducedMotion();
  useSectionReveal(ref);

  const visibleProjects = filter === 'All work' ? projects : projects.filter((project) => project.category === filter);
  return (
    <section className="projects section-paper" id="projects" ref={ref}>
      <div className="page-shell">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> 03 — The selected work</span><span className="section-coordinate">A FEW FRAMES FROM THE ARCHIVE</span></div>
        <div className="projects-heading-row"><div><span className="section-kicker" data-fade>MADE WITH INTENTION</span><h2 className="display-heading projects-heading" data-reveal="words">Selected<br /><span className="outline-word">works.</span></h2></div><p data-reveal="lines">A collection of moving images, thoughtful identities, and visual experiments. Each one starts with a simple question: how should this feel?</p></div>
        <div className="project-filter-row" aria-label="Filter projects">
          <span className="filter-label">FILTER BY <span>↘</span></span>
          <div className="project-filters">{categories.map((category) => <button key={category} type="button" className={filter === category ? 'filter-active' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div>
          <span className="project-count">{String(visibleProjects.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
        </div>
        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.div key={project.id} layout={!reduceMotion} initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }} transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.07, ease: [0.22, 1, 0.36, 1] }}>
                <ProjectCard project={project} onOpen={setSelected} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        <div className="projects-bottomline"><span>PROJECTS ARE PLACEHOLDERS — SWAP IN YOUR REAL WORK IN <code>src/data.js</code></span><span>03 / 05</span></div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
