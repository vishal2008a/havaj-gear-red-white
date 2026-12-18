/**
 * Havaj Gears — Cinematic Intro Controller
 * Duration: ~3 seconds, non-blocking, respects sessionStorage, ?autostart=1, and reduced motion.
 */

export const INTRO_STORAGE_KEY = 'havaj_gears_intro_seen';
export const INTRO_DURATION_MS = 2900;

/**
 * Pure predicate deciding whether the intro overlay should be skipped immediately.
 */
export function shouldSkipIntro({ search = '', seenInSession = false, prefersReducedMotion = false } = {}) {
  const params = new URLSearchParams(search);
  if (params.get('autostart') === '1') {
    return true;
  }
  if (prefersReducedMotion) {
    return true;
  }
  if (seenInSession) {
    return true;
  }
  return false;
}

export function initIntro() {
  const overlay = document.getElementById('intro-overlay');
  if (!overlay) return;

  const skipBtn = document.getElementById('intro-skip-btn');

  let seenInSession = false;
  try {
    seenInSession = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
  } catch {
    seenInSession = false;
  }

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const dismissIntro = () => {
    overlay.classList.add('is-hidden');
    overlay.setAttribute('aria-hidden', 'true');
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in private browsing contexts
    }
  };

  if (
    shouldSkipIntro({
      search: window.location.search,
      seenInSession,
      prefersReducedMotion,
    })
  ) {
    dismissIntro();
    return;
  }

  overlay.classList.add('is-playing');
  overlay.setAttribute('aria-hidden', 'false');

  const timerId = window.setTimeout(dismissIntro, INTRO_DURATION_MS);

  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      window.clearTimeout(timerId);
      dismissIntro();
    });
  }
}
