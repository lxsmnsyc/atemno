import { placeThumbs } from './thumb';

/**
 * The package manager picker on install commands. The choice lives in the
 * `data-pm` attribute of the root element and in local storage, and the
 * stylesheet shows each install command for the chosen manager. One listener
 * on the document handles every picker.
 */

export const PACKAGE_MANAGERS = ['npm', 'pnpm', 'yarn', 'bun'] as const;

export type PackageManager = (typeof PACKAGE_MANAGERS)[number];

const STORAGE_KEY = 'atemno:package-manager';

function isPackageManager(
  value: string | null | undefined,
): value is PackageManager {
  return (
    value !== null &&
    value !== undefined &&
    (PACKAGE_MANAGERS as readonly string[]).includes(value)
  );
}

/* `index.html` restores the choice before first paint with a short inline script that reads this key. */

/** Returns the chosen package manager. */
export function getPackageManager(): PackageManager {
  const value = document.documentElement.dataset.pm;
  return isPackageManager(value) ? value : 'npm';
}

/**
 * Marks the picker buttons of the chosen manager as pressed. Pages call it
 * after they render, because prerendered buttons always mark npm.
 */
export function syncPackageManagerButtons(): void {
  const manager = getPackageManager();
  for (const button of document.querySelectorAll<HTMLElement>(
    '[data-pm-option]',
  )) {
    button.setAttribute(
      'aria-pressed',
      String(button.dataset.pmOption === manager),
    );
  }
  placeThumbs();
}

/** Switches every install command on the page when a picker button is clicked. */
export function onPackageManagerClick(event: MouseEvent): void {
  const button =
    event.target instanceof Element
      ? event.target.closest<HTMLElement>('[data-pm-option]')
      : null;
  const manager = button?.dataset.pmOption;
  if (!isPackageManager(manager)) {
    return;
  }
  document.documentElement.dataset.pm = manager;
  try {
    localStorage.setItem(STORAGE_KEY, manager);
  } catch {
    // Storage can be blocked. The choice then lasts for this page only.
  }
  syncPackageManagerButtons();
}
