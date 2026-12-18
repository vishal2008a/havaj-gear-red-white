/**
 * Havaj Gears — Appearance / Theme Controller
 * Default first-visit theme: Bone White + Crimson Red + Charcoal Edition ('bone')
 * Alternate theme: Black + Crimson Red Edition ('black')
 */

export const THEME_STORAGE_KEY = 'havaj_theme_appearance';
export const DEFAULT_THEME = 'bone';

export function normalizeTheme(value) {
  return value === 'black' ? 'black' : DEFAULT_THEME;
}

export function getNextTheme(currentTheme) {
  return normalizeTheme(currentTheme) === 'black' ? 'bone' : 'black';
}

export function getThemeMeta(theme) {
  const normalized = normalizeTheme(theme);
  if (normalized === 'black') {
    return {
      theme: 'black',
      editionLabel: 'Black + Crimson Red Edition',
      toggleShortText: 'Bone',
      toggleSuffixText: ' Edition',
      toggleAriaLabel: 'Switch appearance to Bone White, Crimson Red and Charcoal edition',
      themeColor: '#090909',
    };
  }

  return {
    theme: 'bone',
    editionLabel: 'Bone White + Crimson Red + Charcoal Edition',
    toggleShortText: 'Black',
    toggleSuffixText: ' Edition',
    toggleAriaLabel: 'Switch appearance to Black and Crimson Red edition',
    themeColor: '#F2F0EB',
  };
}

function readStoredTheme() {
  try {
    return normalizeTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_THEME;
  }
}

function writeStoredTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage unavailability
  }
}

export function applyTheme(theme) {
  const meta = getThemeMeta(theme);
  document.documentElement.dataset.theme = meta.theme;

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', meta.themeColor);
  }

  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', meta.theme === 'black' ? 'true' : 'false');
    toggleBtn.setAttribute('aria-label', meta.toggleAriaLabel);

    const shortEl = toggleBtn.querySelector('.theme-toggle-short');
    const suffixEl = toggleBtn.querySelector('.theme-toggle-suffix');
    if (shortEl) shortEl.textContent = meta.toggleShortText;
    if (suffixEl) suffixEl.textContent = meta.toggleSuffixText;
  }

  return meta;
}

export function initTheme() {
  const initial = normalizeTheme(document.documentElement.dataset.theme || readStoredTheme());
  applyTheme(initial);

  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const current = normalizeTheme(document.documentElement.dataset.theme);
    const next = getNextTheme(current);
    applyTheme(next);
    writeStoredTheme(next);
  });
}
