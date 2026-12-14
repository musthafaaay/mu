import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <a href="#home" className="footer-brand"><span>MUHAMMED MUSTHAFA K P</span><span>CREATIVE VISUAL STORYTELLER</span></a>
        <div className="footer-center"><span>© 2026 ALL RIGHTS RESERVED.</span><span>MADE WITH INTENTION <i>·</i> KERALA, INDIA</span></div>
        <a href="#home" className="back-to-top">BACK TO TOP <ArrowUpRight size={15} /></a>
      </div>
    </footer>
  );
}
