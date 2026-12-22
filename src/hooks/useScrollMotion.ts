import { useEffect } from 'react';

/**
 * Lightweight, zero-rerender scroll motion engine.
 * Updates CSS custom properties (--page-scroll and per-element --section-p)
 * inside a single passive scroll -> requestAnimationFrame loop.
 * GPU-composited transforms and opacity only; automatically respects reduced motion.
 */
export function useScrollMotion(routeKey: string) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const root = document.documentElement;
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    );
    const scrollStageEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-scroll-stage]')
    );

    if (prefersReduced) {
      revealEls.forEach((el) => el.setAttribute('data-visible', 'true'));
      scrollStageEls.forEach((el) => el.style.setProperty('--stage-p', '0.5'));
      root.style.setProperty('--page-scroll', '0');
      return;
    }

    // IntersectionObserver for crisp one-time entrance reveals
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    revealEls.forEach((el) => io.observe(el));

    // Single rAF-throttled scroll progress updater
    let ticking = false;
    const updateScrollVars = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pageProgress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      root.style.setProperty('--page-scroll', pageProgress.toFixed(4));

      const vh = window.innerHeight || 1;
      for (let i = 0; i < scrollStageEls.length; i++) {
        const el = scrollStageEls[i];
        const rect = el.getBoundingClientRect();
        // Progress 0 when entering bottom of viewport, 1 when leaving top
        const raw = (vh - rect.top) / (vh + rect.height);
        const clamped = Math.min(1, Math.max(0, raw));
        el.style.setProperty('--stage-p', clamped.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollVars);
      }
    };

    updateScrollVars();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [routeKey]);
}
