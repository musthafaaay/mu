import { useEffect, useState } from 'react';

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const exitTimer = window.setTimeout(() => setExiting(true), 1100);
    const removeTimer = window.setTimeout(() => setVisible(false), reduceMotion ? 1100 : 1950);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return <div className={`preloader${exiting ? ' is-exiting' : ''}`} aria-hidden="true">
    <div className="preloader-inner">
      <span className="preloader-mark">MM<span>·</span></span>
      <span className="preloader-caption">A visual practice</span>
      <div className="preloader-line" />
    </div>
  </div>;
}
