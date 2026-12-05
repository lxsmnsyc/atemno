import { createSignal } from 'solid-js';
import { version } from '../../../packages/atemno/package.json';

// State shared by the header and the pages. Each page load renders one
// tree, so module-level signals are enough here.

/** Whether the docs navigation drawer is open on small screens. */
export const [menuOpen, setMenuOpen] = createSignal(false);

/** Whether the search dialog is open. */
export const [searchOpen, setSearchOpen] = createSignal(false);

export const REPOSITORY_URL = 'https://github.com/lxsmnsyc/atemno';

// The package has not been published yet, and `v0.0.0` would read as a bug.
export const RELEASE = version === '0.0.0' ? 'unreleased' : `v${version}`;
