import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export default function useSectionReveal(ref) {
  useEffect(() => {
    const section = ref.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const splits = [];
    const context = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(section.querySelectorAll('[data-reveal]'), { autoAlpha: 1, clearProps: 'all' });
        return;
      }

      section.querySelectorAll('[data-reveal]').forEach((element) => {
        const mode = element.dataset.reveal;
        const types = mode === 'chars' ? 'chars' : mode === 'lines' ? 'lines,words' : 'words';
        const split = new SplitType(element, { types });
        splits.push(split);
        if (mode === 'words') {
          split.words.forEach((word) => {
            const mask = document.createElement('span');
            mask.className = 'word-mask';
            word.parentNode.insertBefore(mask, word);
            mask.appendChild(word);
          });
        }
        if (mode === 'lines') {
          split.lines.forEach((line) => {
            const inner = document.createElement('span');
            inner.className = 'line-inner';
            while (line.firstChild) inner.appendChild(line.firstChild);
            line.appendChild(inner);
          });
        }
        const targets = mode === 'chars' ? split.chars : mode === 'lines' ? split.lines.map((line) => line.querySelector('.line-inner')) : split.words;
        gsap.from(targets, {
          yPercent: mode === 'lines' ? 105 : 115,
          autoAlpha: 0,
          filter: mode === 'chars' ? 'blur(8px)' : 'blur(5px)',
          duration: mode === 'chars' ? 0.75 : 0.9,
          stagger: mode === 'chars' ? 0.025 : mode === 'lines' ? 0.12 : 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        });
      });

      section.querySelectorAll('[data-fade]').forEach((element, index) => {
        gsap.from(element, {
          y: 28,
          autoAlpha: 0,
          filter: 'blur(7px)',
          duration: 0.85,
          delay: (index % 4) * 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 91%', once: true },
        });
      });

      section.querySelectorAll('[data-image-reveal]').forEach((element) => {
        gsap.fromTo(element,
          { clipPath: 'inset(12% 0 0 0)', scale: 0.96, autoAlpha: 0, filter: 'blur(8px)' },
          {
            clipPath: 'inset(0% 0 0 0)', scale: 1, autoAlpha: 1, filter: 'blur(0px)',
            duration: 1.25, ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 87%', once: true },
          },
        );
      });

      section.querySelectorAll('[data-icon-reveal]').forEach((element) => {
        gsap.from(element.querySelectorAll('.software-monogram, svg'), {
          scale: 0.7,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'back.out(1.6)',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        });
      });
    }, section);

    return () => {
      context.revert();
      splits.forEach((split) => split.revert());
    };
  }, [ref]);
}
