import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import useSectionReveal from '../hooks/useSectionReveal.js';

export default function About() {
  const ref = useRef(null);
  useSectionReveal(ref);
  return (
    <section className="about section-paper" id="about" ref={ref}>
      <div className="page-shell">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> 01 — The person behind it</span><span className="section-coordinate">KONDOTTY <span>·</span> MALAPPURAM, KERALA</span></div>
        <div className="about-grid">
          <div className="about-heading-column">
            <span className="section-kicker" data-fade>THE POINT OF VIEW</span>
            <h2 className="display-heading about-heading" data-reveal="words">Behind<br />the <span className="outline-word">frame.</span></h2>
            <div className="about-image-wrap" data-image-reveal>
              <img src="/images/creative-video-editing-workspace-illustration.svg" width="820" height="620" alt="Illustrated creative workspace with a video editing screen" loading="lazy" decoding="async" />
              <div className="about-image-label"><span>IN THE MAKING</span><span>FIG. 01</span></div>
            </div>
          </div>
          <div className="about-copy-column">
            <p className="about-lead" data-reveal="lines">I’m Muhammed Musthafa K P, a professional video editor and graphic designer based in Kondotty, Malappuram, Kerala. I shape ideas through video production, editing, colour, motion, and visual storytelling.</p>
            <p className="about-body" data-reveal="lines">From a carefully paced film to a considered visual identity, I bring a thoughtful eye to each frame and form. I welcome freelance creative enquiries from Malappuram and across <span>Kerala.</span></p>
            <div className="about-manifesto" data-fade><span className="manifesto-line" /><p>Good work is felt<br />before it is explained.</p><span className="manifesto-index">A NOTE TO SELF&nbsp; / &nbsp;001</span></div>
            <a className="text-link about-link" href="#skills" data-fade>Explore my craft <span className="link-arrow">↘</span><ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="about-bottomline"><span>THOUGHTFUL BY DESIGN. HUMAN BY NATURE.</span><span>01 / 05</span></div>
      </div>
    </section>
  );
}
