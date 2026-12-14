import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import useSectionReveal from '../hooks/useSectionReveal.js';

export default function About() {
  const ref = useRef(null);
  useSectionReveal(ref);
  return (
    <section className="about section-paper" id="about" ref={ref}>
      <div className="page-shell">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> 01 — The person behind it</span><span className="section-coordinate">MALAPPURAM, KERALA <span>·</span> 11° 02' N</span></div>
        <div className="about-grid">
          <div className="about-heading-column">
            <span className="section-kicker" data-fade>THE POINT OF VIEW</span>
            <h2 className="display-heading about-heading" data-reveal="words">Behind<br />the <span className="outline-word">frame.</span></h2>
            <div className="about-image-wrap" data-image-reveal>
              <img src="/images/about-studio.svg" alt="Abstract studio scene placeholder; replace with an editing or behind-the-scenes photo" loading="lazy" />
              <div className="about-image-label"><span>IN THE MAKING</span><span>FIG. 01</span></div>
            </div>
          </div>
          <div className="about-copy-column">
            <p className="about-lead" data-reveal="lines">I’m Muhammed Musthafa K P, a creative visual storyteller passionate about video editing, colour grading, motion graphics, and graphic design.</p>
            <p className="about-body" data-reveal="lines">I transform ideas into meaningful visual experiences through storytelling, creativity, and design. Every cut, every tone, every frame is a chance to make someone <span>feel something.</span></p>
            <div className="about-manifesto" data-fade><span className="manifesto-line" /><p>Good work is felt<br />before it is explained.</p><span className="manifesto-index">A NOTE TO SELF&nbsp; / &nbsp;001</span></div>
            <a className="text-link about-link" href="#skills" data-fade>Explore my craft <span className="link-arrow">↘</span><ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="about-bottomline"><span>THOUGHTFUL BY DESIGN. HUMAN BY NATURE.</span><span>01 / 05</span></div>
      </div>
    </section>
  );
}
