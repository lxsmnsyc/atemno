import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { PACKAGE_MANAGERS } from '../lib/package-manager';
import CopyButton from './CopyButton';

const INSTALL_COMMANDS = {
  npm: 'npm install atemno',
  pnpm: 'pnpm add atemno',
  yarn: 'yarn add atemno',
  bun: 'bun add atemno',
} as const;

/**
 * The package manager picker, one command and a copy button. Every picker on
 * the page follows the choice, which is kept in `data-pm` on the root element.
 */
export default function InstallCommand(): JSX.Element {
  return (
    <div class="install">
      <span
        class="pills"
        data-thumb=""
        role="group"
        aria-label="Package manager"
      >
        <For each={PACKAGE_MANAGERS}>
          {manager => (
            <button
              type="button"
              class="pill"
              data-pm-option={manager}
              aria-pressed={manager === 'npm' ? 'true' : 'false'}
            >
              {manager}
            </button>
          )}
        </For>
      </span>
      <For each={PACKAGE_MANAGERS}>
        {manager => (
          <div class="install-line" data-pm-command={manager}>
            <code>{INSTALL_COMMANDS[manager]}</code>
            <CopyButton text={INSTALL_COMMANDS[manager]} />
          </div>
        )}
      </For>
    </div>
  );
}
