/**
 * Havaj Gears — Navigation & Scroll Header Controller
 * Handles scroll-based header background transition, active section links,
 * and fixed mobile overlay menu without pushing layout content downward.
 */

export function initNavigation() {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const menuClose = document.getElementById('mobile-menu-close');
  const mobileOverlay = document.getElementById('mobile-menu-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const desktopLinks = document.querySelectorAll('.header-navbar .nav-link');

  const updateScrollHeader = () => {
    if (!header) return;
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  updateScrollHeader();
  window.addEventListener('scroll', updateScrollHeader, { passive: true });

  const openMobileMenu = () => {
    if (!mobileOverlay || !menuToggle) return;
    mobileOverlay.classList.add('is-open');
    mobileOverlay.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    if (menuClose) {
      menuClose.focus();
    }
  };

  const closeMobileMenu = ({ restoreFocus = true } = {}) => {
    if (!mobileOverlay || !menuToggle) return;
    if (!mobileOverlay.classList.contains('is-open')) return;
    mobileOverlay.classList.remove('is-open');
    mobileOverlay.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    if (restoreFocus) {
      menuToggle.focus();
    }
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', openMobileMenu);
  }

  if (menuClose) {
    menuClose.addEventListener('click', () => closeMobileMenu({ restoreFocus: true }));
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu({ restoreFocus: false });
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMobileMenu({ restoreFocus: true });
    }
  });

  // Highlight active section in desktop nav
  if ('IntersectionObserver' in window && desktopLinks.length > 0) {
    const sections = ['home', 'shop', 'collection', 'about']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          desktopLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }
}
