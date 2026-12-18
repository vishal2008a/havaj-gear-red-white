/**
 * Havaj Gears — Main Entry Point (ES Module)
 * Initializes critical intro/navigation immediately and dynamically imports non-critical modules.
 */

import { initTheme } from './theme.js';
import { initIntro } from './intro.js';
import { initNavigation } from './navigation.js';

function boot() {
  initTheme();
  initIntro();
  initNavigation();

  // Dynamically load non-critical interactive modules without blocking initial paint
  Promise.all([
    import('./animations.js'),
    import('./product.js'),
    import('./lazy-load.js'),
  ])
    .then(([animationsMod, productMod, lazyMod]) => {
      animationsMod.initAnimations();
      productMod.initProduct();
      lazyMod.initLazyLoad();
    })
    .catch((err) => {
      console.error('Failed to initialize secondary Havaj Gears modules:', err);
    });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
