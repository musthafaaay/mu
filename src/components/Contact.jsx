import { useRef } from 'react';
import { ArrowDownRight, ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import useSectionReveal from '../hooks/useSectionReveal.js';

const whatsappUrl = 'https://wa.me/919072953030?text=Hello%20Muhammed!%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20creative%20project%20with%20you.';

export default function Contact() {
  const ref = useRef(null);
  useSectionReveal(ref);
  return (
    <section className="contact section-dark" id="contact" ref={ref}>
      <div className="contact-glow" aria-hidden="true" />
      <div className="page-shell">
        <div className="section-topline"><span className="eyebrow"><span className="eyebrow-line" /> 04 — The next chapter</span><span className="section-coordinate">GOOD THINGS START WITH A HELLO</span></div>
        <div className="contact-content">
          <span className="section-kicker" data-fade>CONTACT FOR CREATIVE PROJECTS</span>
          <h2 className="contact-heading" data-reveal="words">Let’s create<br /><span>something</span><br />great<span className="contact-period">.</span></h2>
          <div className="contact-lower">
            <p data-reveal="lines">For freelance video editing, video production, graphic design, or visual storytelling enquiries, get in touch. I’m based in Kondotty, Malappuram, and welcome projects from across Kerala.</p>
            <a className="whatsapp-button" href={whatsappUrl} target="_blank" rel="noreferrer" data-fade>
              <span className="whatsapp-symbol"><MessageCircle size={20} strokeWidth={1.5} /></span><span className="whatsapp-button-copy"><small>START A CONVERSATION</small><strong>Message me on WhatsApp</strong></span><ArrowUpRight className="whatsapp-arrow" size={20} />
            </a>
          </div>
          <div className="contact-details">
            <a href="tel:+919072953030" className="contact-detail"><span className="contact-detail-label">WHATSAPP / PHONE</span><span>+91 90729 53030 <ArrowUpRight size={15} /></span></a>
            <a href="mailto:mhdmusthafakp4@gmail.com" className="contact-detail"><span className="contact-detail-label">EMAIL</span><span>mhdmusthafakp4@gmail.com <Mail size={15} /></span></a>
            <a href="https://instagram.com/musthafaaay" target="_blank" rel="noreferrer" className="contact-detail"><span className="contact-detail-label">INSTAGRAM</span><span>@musthafaaay <Instagram size={15} /></span></a>
          </div>
        </div>
        <div className="contact-endnote"><span>IF IT FEELS RIGHT, LET’S MAKE IT REAL.</span><ArrowDownRight size={17} /></div>
      </div>
    </section>
  );
}
