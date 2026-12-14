import { useRef } from 'react';
import { Aperture, ArrowUpRight, Clapperboard, Layers3, PenTool, Scissors } from 'lucide-react';
import useSectionReveal from '../hooks/useSectionReveal.js';

const skills = [
  { name: 'Adobe Premiere Pro', short: 'Pr', type: 'Video editing', description: 'Finding the rhythm in a story, one considered cut at a time.', icon: Scissors, className: 'adobe-premiere' },
  { name: 'DaVinci Resolve', short: 'DR', type: 'Colour & finishing', description: 'Giving every frame its own light, texture, and atmosphere.', icon: Aperture, className: 'davinci' },
  { name: 'Adobe After Effects', short: 'Ae', type: 'Motion graphics', description: 'Bringing visual systems to life through movement and time.', icon: Layers3, className: 'adobe-after' },
  { name: 'Adobe Photoshop', short: 'Ps', type: 'Image making', description: 'Composing details into a clear and memorable visual language.', icon: Clapperboard, className: 'adobe-photoshop' },
  { name: 'Adobe Illustrator', short: 'Ai', type: 'Graphic design', description: 'Building identities and forms with clarity and intention.', icon: PenTool, className: 'adobe-illustrator' },
];

export default function Skills() {
  const ref = useRef(null);
  useSectionReveal(ref);
  return (
    <section className="skills section-dark" id="skills" ref={ref}>
      <div className="page-shell">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> 02 — The toolkit</span><span className="section-coordinate">TOOLS, CHOSEN WITH CARE</span></div>
        <div className="skills-intro">
          <div><span className="section-kicker" data-fade>CRAFT / SOFTWARE / CURIOSITY</span><h2 className="display-heading skills-heading" data-reveal="chars">Tools of<br /><span>my craft.</span></h2></div>
          <p data-reveal="lines">A small, considered toolkit for shaping raw material into work that feels intentional. The software is only the starting point.</p>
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
        <div className="skills-footnote"><span>01—05 / SOFTWARE IS A TOOL. TASTE IS THE PRACTICE.</span><span>02 / 05</span></div>
      </div>
    </section>
  );
}
