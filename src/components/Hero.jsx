import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const portraitImage = '/images/portrait-placeholder.svg'; // Replace with your portrait file in public/images.

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const context = gsap.context(() => {
      if (reduceMotion) return;
      const timeline = gsap.timeline({ delay: 0.1, defaults: { ease: 'power3.out' } });
      timeline
        .from('.hero-kicker', { y: 15, autoAlpha: 0, duration: 0.65 })
        .from('.hero-name-line .hero-char', { yPercent: 115, autoAlpha: 0, filter: 'blur(9px)', stagger: 0.035, duration: 0.9 }, '-=0.25')
        .from('.hero-title', { x: -18, autoAlpha: 0, duration: 0.7 }, '-=0.25')
        .from('.hero-copy, .hero-cta-row', { y: 18, autoAlpha: 0, stagger: 0.15, duration: 0.7 }, '-=0.15')
        .from('.portrait-frame', { clipPath: 'inset(100% 0 0 0)', scale: 1.04, autoAlpha: 0, duration: 1.25, ease: 'power4.inOut' }, '-=1.1')
        .from('.hero-image-note, .hero-scroll', { autoAlpha: 0, y: 12, stagger: 0.15, duration: 0.55 }, '-=0.25')
        .from('.hero-marquee', { autoAlpha: 0, y: 10, duration: 0.5 }, '-=0.2');

      gsap.to('.portrait-art', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, hero);
    return () => context.revert();
  }, []);

  return (
    <section className="hero section-dark" id="home" ref={heroRef}>
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="hero-layout page-shell">
        <div className="hero-copy-wrap">
          <div className="hero-kicker eyebrow"><span className="eyebrow-line" /> Independent creative practice <span className="eyebrow-muted">/ Kerala, India</span></div>
          <h1 className="hero-name" aria-label="Muhammed Musthafa K P">
            <span className="hero-name-line"><span className="hero-name-inner">{Array.from('MUHAMMED').map((letter, i) => <span className="hero-char" key={`${letter}-${i}`}>{letter}</span>)}</span></span>
            <span className="hero-name-line hero-name-second"><span className="hero-name-inner">{Array.from('MUSTHAFA').map((letter, i) => <span className="hero-char" key={`${letter}-${i}`}>{letter}</span>)}<span className="hero-name-initials">K P</span></span></span>
          </h1>
          <div className="hero-title"><span className="hero-title-index">01 / 03</span><span>Video editor <i>·</i> Colour grader <i>·</i> Graphic designer</span></div>
          <p className="hero-copy">I shape feeling into frames — with a careful eye for <span>story</span>, <span>colour</span>, and the details in between.</p>
          <div className="hero-cta-row">
            <a href="#projects" className="button button-primary">Explore selected work <ArrowUpRight size={16} /></a>
            <a href="#about" className="text-link">A little about me <span className="link-arrow">↘</span></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-index">FRAME 001 <span>·</span> VISUAL STORYTELLER</div>
          <div className="portrait-frame">
            <div className="portrait-color-wash" />
            <img className="portrait-art" src={portraitImage} alt="Replace this portrait placeholder with your photograph" />
            <div className="portrait-corner portrait-corner-tl" />
            <div className="portrait-corner portrait-corner-br" />
            <div className="portrait-side-label">INDEPENDENT / 2026</div>
          </div>
          <div className="hero-image-note"><span className="note-dot" /> Your portrait goes here <span className="note-rule" /></div>
          <div className="hero-visual-caption"><span>VISUALS WITH INTENTION</span><span>09° 58' N&nbsp; 76° 16' E</span></div>
        </div>
      </div>
      <div className="hero-marquee" aria-label="Creative thinker — visual storyteller — video editor">
        <div className="marquee-track">{[0, 1].map((n) => <div className="marquee-group" key={n}><span>Creative thinker</span><b>✳</b><span>Visual storyteller</span><b>✳</b><span>Video editor</span><b>✳</b><span>Creative thinker</span><b>✳</b><span>Visual storyteller</span><b>✳</b><span>Video editor</span><b>✳</b></div>)}</div>
      </div>
      <a className="hero-scroll" href="#about"><span>Scroll to explore</span><span className="scroll-icon"><ArrowDown size={15} /></span></a>
    </section>
  );
}
