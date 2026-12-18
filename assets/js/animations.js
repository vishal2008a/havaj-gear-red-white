/**
 * Havaj Gears — IntersectionObserver Section Reveals & Lightweight Parallax
 * Uses compositor transforms only; honors prefers-reduced-motion.
 */

export function initAnimations() {
  document.documentElement.classList.add('js-ready');

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealEls = document.querySelectorAll('[data-reveal]');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // Lightweight desktop parallax for Brand Statement background
  const parallaxTarget = document.querySelector('[data-parallax]');
  if (!parallaxTarget) return;

  let ticking = false;
  const updateParallax = () => {
    ticking = false;
    if (window.innerWidth < 768) {
      parallaxTarget.style.transform = '';
      return;
    }
    const parent = parallaxTarget.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const viewportH = window.innerHeight || 900;
    if (rect.bottom < 0 || rect.top > viewportH) return;
    const progress = (rect.top - viewportH * 0.5) / viewportH;
    const offsetY = Math.max(-28, Math.min(28, progress * -32));
    parallaxTarget.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    },
    { passive: true }
  );
}
