/**
 * Havaj Gears — Non-Critical Progressive Image Loader
 * Enhances below-the-fold lazy images and observes data-src elements if added later.
 */

export function initLazyLoad() {
  const deferredImages = document.querySelectorAll('img[data-src]');
  if (deferredImages.length === 0) return;

  const swapSource = (img) => {
    const src = img.getAttribute('data-src');
    const srcset = img.getAttribute('data-srcset');
    if (srcset) img.setAttribute('srcset', srcset);
    if (src) img.setAttribute('src', src);
    img.removeAttribute('data-src');
    img.removeAttribute('data-srcset');
  };

  if (!('IntersectionObserver' in window)) {
    deferredImages.forEach(swapSource);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        swapSource(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: '200px 0px' }
  );

  deferredImages.forEach((img) => observer.observe(img));
}
