import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="preloader" initial={reduceMotion ? false : { y: 0 }} exit={reduceMotion ? { opacity: 0 } : { y: '-100%' }} transition={{ duration: reduceMotion ? 0 : 0.85, ease: [0.76, 0, 0.24, 1] }} aria-hidden="true">
          <div className="preloader-inner">
            <span className="preloader-mark">MM<span>·</span></span>
            <span className="preloader-caption">A visual practice</span>
            <motion.div className="preloader-line" initial={reduceMotion ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: reduceMotion ? 0 : 0.8, ease: 'easeInOut' }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
