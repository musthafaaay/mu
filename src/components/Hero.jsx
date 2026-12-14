import { ArrowDown, ArrowUpRight } from 'lucide-react';

const portraitImage = '/images/muhammed-musthafa-k-p-video-editor-kerala.jpg';

export default function Hero() {
  return (
    <section className="hero section-dark" id="home">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="hero-layout page-shell">
        <div className="hero-copy-wrap">
          <div className="hero-kicker eyebrow"><span className="eyebrow-line" /> Independent creative practice <span className="eyebrow-muted">/ Kerala, India</span></div>
          <h1 className="hero-name" aria-label="Muhammed Musthafa K P">
            <span className="hero-name-line"><span className="hero-name-inner">{Array.from('MUHAMMED').map((letter, i) => <span className="hero-char" style={{ '--char-index': i }} key={`${letter}-${i}`}>{letter}</span>)}</span></span>
            <span className="hero-name-line hero-name-second"><span className="hero-name-inner">{Array.from('MUSTHAFA').map((letter, i) => <span className="hero-char" style={{ '--char-index': i + 8 }} key={`${letter}-${i}`}>{letter}</span>)}<span className="hero-name-initials">K P</span></span></span>
          </h1>
          <h2 className="hero-title"><span className="hero-title-index">01 / 03</span><span>Video editor &amp; graphic designer in Kerala</span></h2>
          <p className="hero-copy">I’m a video editor and graphic designer in Kerala, shaping stories through <span>video production</span>, colour, motion, and thoughtful design.</p>
          <div className="hero-cta-row">
            <a href="#projects" className="button button-primary">Explore selected work <ArrowUpRight size={16} /></a>
            <a href="#about" className="text-link">A little about me <span className="link-arrow">↘</span></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-index">FRAME 001 <span>·</span> VISUAL STORYTELLER</div>
          <div className="portrait-frame">
            <div className="portrait-color-wash" />
            <img className="portrait-art" src="/images/muhammed-musthafa-k-p-video-editor-kerala-480.jpg" srcSet={`${portraitImage.replace('.jpg', '-480.jpg')} 480w, ${portraitImage} 1000w`} sizes="(max-width: 900px) min(81vw, 390px), (max-width: 1100px) 42vw, 470px" width="1000" height="1000" fetchpriority="high" decoding="async" alt="Portrait of Muhammed Musthafa K P" />
            <div className="portrait-corner portrait-corner-tl" />
            <div className="portrait-corner portrait-corner-br" />
            <div className="portrait-side-label">INDEPENDENT / 2026</div>
          </div>
          <div className="hero-image-note"><span className="note-dot" /> Visual storyteller <span className="note-rule" /></div>
          <div className="hero-visual-caption"><span>VISUALS WITH INTENTION</span><span>KONDOTTY · MALAPPURAM</span></div>
        </div>
      </div>
      <div className="hero-marquee" aria-label="Creative thinker — visual storyteller — video editor">
        <div className="marquee-track">{[0, 1].map((n) => <div className="marquee-group" key={n}><span>Creative thinker</span><b>✳</b><span>Visual storyteller</span><b>✳</b><span>Video editor</span><b>✳</b><span>Creative thinker</span><b>✳</b><span>Visual storyteller</span><b>✳</b><span>Video editor</span><b>✳</b></div>)}</div>
      </div>
      <a className="hero-scroll" href="#about"><span>Scroll to explore</span><span className="scroll-icon"><ArrowDown size={15} /></span></a>
    </section>
  );
}
