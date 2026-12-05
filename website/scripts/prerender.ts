// Writes every page of the site to a static HTML file in `dist`. Pages are
// found by following internal links, starting from the home page. Each one is
// rendered by the server bundle and spliced into the client's `index.html`,
// which the browser then hydrates.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { AssetManifest } from '@solidjs/web';
import type { RenderedPage } from '../src/entry-server.tsx';

const DIST = path.resolve(import.meta.dirname, '../dist');
const SERVER = path.resolve(import.meta.dirname, '../dist-server');
const LINK_PATTERN = /href="(\/[^"#?]*)/g;
const TRAILING_SLASH = /\/$/;
const ROOT = '<div id="root"></div>';

// Link previews need absolute URLs. `SITE_URL` overrides the production
// domain, for a preview or another host.
const SITE_URL = process.env.SITE_URL ?? 'https://atemno.pages.dev';
const IMAGE_ALT =
  'atemno: state that reruns only what you read. After a write and one read, three of four computeds reran.';

const server = (await import(path.join(SERVER, 'entry-server.js'))) as {
  render: (url: string, manifest: AssetManifest) => Promise<RenderedPage>;
};
const template = await readFile(path.join(DIST, 'index.html'), 'utf8');
const manifest = JSON.parse(
  await readFile(path.join(DIST, '.vite/manifest.json'), 'utf8'),
) as AssetManifest;
manifest._base = '/';

async function render(url: string): Promise<RenderedPage> {
  return server.render(url, manifest);
}

function escapeHTML(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceOnce(
  source: string,
  pattern: string | RegExp,
  value: string,
): string {
  if (!source.match(pattern)) {
    throw new Error(`index.html has no ${String(pattern)} to replace.`);
  }
  return source.replace(pattern, () => value);
}

const LINK_TAG = /<link\b[^>]*\bhref="([^"]+)"[^>]*>/g;

/** Drops the stylesheets and preloads the template already links to. */
function withoutLinksIn(source: string, head: string): string {
  return head.replace(LINK_TAG, (tag, href: string) =>
    source.includes(`href="${href}"`) ? '' : tag,
  );
}

/**
 * The canonical link, the Open Graph tags and a large-image card. Every page
 * shares `public/og.png`, rendered by `pnpm og`. The 404 page has no URL of
 * its own, so it gets no canonical link.
 */
function shareTags(page: RenderedPage, pathname: string | undefined): string {
  const image = new URL('/og.png', SITE_URL).href;
  const tags = [
    ['og:type', 'website'],
    ['og:site_name', 'atemno'],
    ['og:title', page.title],
    ['og:description', page.description],
    ['og:image', image],
    ['og:image:width', '1200'],
    ['og:image:height', '630'],
    ['og:image:alt', IMAGE_ALT],
  ];
  let head = '';
  if (pathname) {
    const url = new URL(pathname, SITE_URL).href;
    head += `<link rel="canonical" href="${escapeHTML(url)}" />`;
    tags.push(['og:url', url]);
  }
  for (const [property, content] of tags) {
    head += `<meta property="${property}" content="${escapeHTML(content)}" />`;
  }
  head += '<meta name="twitter:card" content="summary_large_image" />';
  return head;
}

function toDocument(page: RenderedPage, pathname?: string): string {
  let html = template;
  html = replaceOnce(
    html,
    /<title>[^<]*<\/title>/,
    `<title>${escapeHTML(page.title)}</title>`,
  );
  html = replaceOnce(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHTML(page.description)}" />`,
  );
  html = replaceOnce(
    html,
    '</head>',
    `${shareTags(page, pathname)}${withoutLinksIn(template, page.head)}</head>`,
  );
  return replaceOnce(html, ROOT, `<div id="root">${page.html}</div>`);
}

function outputFile(pathname: string): string {
  return pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`;
}

function isPage(pathname: string): boolean {
  return !path.extname(pathname);
}

async function write(
  file: string,
  page: RenderedPage,
  pathname?: string,
): Promise<void> {
  const target = path.join(DIST, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, toDocument(page, pathname));
}

const queue = ['/'];
const seen = new Set(queue);

for (let i = 0; i < queue.length; i++) {
  const pathname = queue[i];
  const page = await render(pathname);
  if (page.html.includes('class="not-found"')) {
    throw new Error(`${pathname} is linked from the site but has no page.`);
  }
  await write(outputFile(pathname), page, pathname);
  console.log(`prerendered ${pathname}`);

  for (const [, href] of page.html.matchAll(LINK_PATTERN)) {
    const next = href.replace(TRAILING_SLASH, '') || '/';
    if (isPage(next) && !seen.has(next)) {
      seen.add(next);
      queue.push(next);
    }
  }
}

// Static hosts serve `404.html` for paths that have no file.
await write('404.html', await render('/404'));
console.log('prerendered 404');

// The static files replace the server bundle, and the manifest has been used.
await rm(SERVER, { recursive: true });
await rm(path.join(DIST, '.vite'), { recursive: true });
