// The copy button of a Markdown code block, as HTML. It matches the markup of
// `src/components/CopyButton.tsx`, so both get the same Banig icon button and
// the same click handler in `src/lib/copy.ts`.

const ICON_ATTRIBUTES =
  'class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

const COPY_ICON = `<svg ${ICON_ATTRIBUTES}><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;
const CHECK_ICON = `<svg ${ICON_ATTRIBUTES}><path d="M20 6 9 17l-5-5"/></svg>`;
const CIRCLE_X_ICON = `<svg ${ICON_ATTRIBUTES}><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>`;

export const COPY_BUTTON = [
  '<button type="button" class="code-copy" data-copy aria-label="Copy code">',
  '<span class="swap">',
  `<span data-off>${COPY_ICON}</span>`,
  `<span data-on>${CHECK_ICON}</span>`,
  `<span data-fail>${CIRCLE_X_ICON}</span>`,
  '</span>',
  '</button>',
].join('');
