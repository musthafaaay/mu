import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import useSectionReveal from '../hooks/useSectionReveal.js';
import { categories, projects } from '../data.js';

function ProjectCard({ project, onOpen }) {
  return (
    <button className={`project-card ${project.className}`} type="button" onClick={() => onOpen(project)} aria-label={`Open project ${project.title}`}>
      <div className="project-image-wrap">
        <img src={project.image} width={project.imageWidth} height={project.imageHeight} alt={project.imageAlt} loading="lazy" decoding="async" />
        <div className="project-image-shade" />
        <span className="project-image-index">PROJECT / {project.id}</span>
        <span className="project-open"><ArrowUpRight size={19} /></span>
        <span className="project-image-caption">{project.video ? 'VIDEO PROJECT · OPEN TO VIEW' : 'REPLACE WITH PROJECT MEDIA'}</span>
      </div>
      <div className="project-card-info">
        <div><span className="project-category">{project.category} <i>·</i> {project.year}</span><h3>{project.title}</h3><p>{project.description}</p></div>
        <ArrowDownRight className="project-card-arrow" size={19} />
      </div>
    </button>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [project, onClose]);

  if (!project) return null;

  return <div className="project-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className={`project-modal${project.video ? ' project-modal-video' : ''}`} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-topline"><span><span className="eyebrow-line" /> PROJECT / {project.id}</span><button type="button" aria-label="Close project preview" onClick={onClose}><X size={19} /></button></div>
      <div className="modal-image">{project.video ? <video src={project.video} poster={project.image} controls playsInline preload="none" aria-label={`${project.title} project film`} /> : <img src={project.image} width={project.imageWidth} height={project.imageHeight} alt={project.imageAlt} loading="lazy" decoding="async" />}<span>{project.video ? 'PROJECT FILM' : 'MEDIA PLACEHOLDER — ADD YOUR IMAGE OR VIDEO'}</span></div>
      <div className="modal-copy"><div><span className="project-category">{project.category} <i>·</i> {project.year}</span><h2 id="modal-title">{project.title}</h2></div><div><p>{project.description}</p><span className="modal-deliverables">{project.deliverables}</span></div></div>
      <button className="modal-close-link" type="button" onClick={onClose}><ArrowLeft size={15} /> Back to selected work</button>
    </div>
  </div>;
}

export default function Projects() {
  const ref = useRef(null);
  const [filter, setFilter] = useState('All work');
  const [selected, setSelected] = useState(null);
  useSectionReveal(ref);

  const closeProject = useCallback(() => setSelected(null), []);
  const visibleProjects = filter === 'All work' ? projects : projects.filter((project) => project.category === filter);
  return (
    <section className="projects section-paper" id="projects" ref={ref}>
      <div className="page-shell">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> 03 — The selected work</span><span className="section-coordinate">A FEW FRAMES FROM THE ARCHIVE</span></div>
        <div className="projects-heading-row"><div><span className="section-kicker" data-fade>MY CREATIVE PROJECTS / FILM · MOTION · DESIGN</span><h2 className="display-heading projects-heading" data-reveal="words">Selected<br /><span className="outline-word">works.</span></h2></div><p data-reveal="lines">Explore concept portfolio pieces across creative video production, editing, motion graphics, and visual identity. Each project explores how a story or design can feel.</p></div>
        <div className="project-filter-row" aria-label="Filter projects">
          <span className="filter-label">FILTER BY <span>↘</span></span>
          <div className="project-filters">{categories.map((category) => <button key={category} type="button" className={filter === category ? 'filter-active' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div>
          <span className="project-count">{String(visibleProjects.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
        </div>
        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <div key={project.id} style={{ '--card-index': index }}>
              <ProjectCard project={project} onOpen={setSelected} />
            </div>
          ))}
        </div>
        <div className="projects-bottomline"><span>CONCEPT PORTFOLIO PIECES — PROJECT DETAILS ARE PLACEHOLDERS IN <code>src/data.js</code></span><span>03 / 05</span></div>
      </div>
      <ProjectModal project={selected} onClose={closeProject} />
    </section>
  );
}
