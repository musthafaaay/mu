import { useRef } from 'react';
import { Aperture, ArrowUpRight, Clapperboard, Layers3, PenTool, Scissors, SlidersHorizontal } from 'lucide-react';
import useSectionReveal from '../hooks/useSectionReveal.js';

const skills = [
  { name: 'Adobe Premiere Pro', short: 'Pr', type: 'Video editing', description: 'Shaping story and pace through considered cuts.', icon: Scissors, className: 'adobe-premiere' },
  { name: 'DaVinci Resolve', short: 'DR', type: 'Colour grading', description: 'Finishing images with balanced colour and atmosphere.', icon: Aperture, className: 'davinci' },
  { name: 'Adobe After Effects', short: 'Ae', type: 'Motion graphics', description: 'Bringing type, shape, and visual ideas into motion.', icon: Layers3, className: 'adobe-after' },
  { name: 'Adobe Photoshop', short: 'Ps', type: 'Image making', description: 'Composing imagery into a clear visual language.', icon: Clapperboard, className: 'adobe-photoshop' },
  { name: 'Adobe Illustrator', short: 'Ai', type: 'Graphic design', description: 'Building vector artwork and identity systems.', icon: PenTool, className: 'adobe-illustrator' },
  { name: 'Adobe Lightroom', short: 'Lr', type: 'Photo finishing', description: 'Refining light, tone, and colour in still images.', icon: SlidersHorizontal, className: 'adobe-lightroom' },
];

export default function Skills() {
  const ref = useRef(null);
  useSectionReveal(ref);
  return (
    <section className="skills section-dark" id="skills" ref={ref}>
      <div className="page-shell">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> 02 — Professional skills</span><span className="section-coordinate">EDITING, COLOUR, MOTION & DESIGN</span></div>
        <div className="skills-intro">
          <div><span className="section-kicker" data-fade>VIDEO / PRODUCTION / GRAPHIC DESIGN</span><h2 className="display-heading skills-heading" data-reveal="chars">Professional<br /><span>skills.</span></h2></div>
          <p data-reveal="lines">A practical toolkit for video editing, colour grading, motion graphics, image making, and graphic design. The software supports the story; the choices shape it.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <article className="skill-card" key={skill.name} data-fade style={{ '--card-index': index }}>
                <div className="skill-card-top"><span className="skill-number">0{index + 1}</span><ArrowUpRight className="skill-arrow" size={17} /></div>
                <div className="skill-card-icon" data-icon-reveal><span className={`software-monogram ${skill.className}`}>{skill.short}</span><Icon size={18} strokeWidth={1.5} /></div>
                <span className="skill-type">{skill.type}</span>
                <h3 data-reveal="words">{skill.name}</h3>
                <p data-fade>{skill.description}</p>
                <div className="skill-card-bottom"><span>OPEN TO THE PROCESS</span><span className="skill-card-dot" /></div>
              </article>
            );
          })}
        </div>
        <div className="skills-footnote"><span>01—06 / SOFTWARE IS A TOOL. TASTE IS THE PRACTICE.</span><span>02 / 05</span></div>
      </div>
    </section>
  );
}
