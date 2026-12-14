import { useEffect, useLayoutEffect } from 'react';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function useSectionReveal(ref) {
  useIsomorphicLayoutEffect(() => {
    const section = ref.current;
    if (!section) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const targets = section.querySelectorAll('[data-reveal], [data-fade], [data-image-reveal], [data-icon-reveal]');
    if (!targets.length) return undefined;

    section.classList.add('reveal-ready');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      section.classList.remove('reveal-ready');
      targets.forEach((target) => target.classList.remove('is-visible'));
    };
  }, [ref]);
}
