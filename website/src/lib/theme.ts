export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

/* `index.html` restores the pick before first paint with a short inline script that reads this key. */
/** Returns the theme in effect: the pick, or else the system's. */
export function getTheme(): Theme {
  const pick = document.documentElement.dataset.theme;
  if (pick === 'light' || pick === 'dark') {
    return pick;
  }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Saves the reader's pick and applies it. */
export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked. The pick then lasts for this page only.
  }
}
