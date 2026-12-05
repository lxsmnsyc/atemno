import type { JSX } from '@solidjs/web';
import { For, Show, onSettled } from 'solid-js';
import showcase from 'virtual:showcase';
import HeroGraph from '../components/HeroGraph';
import { ArrowRightIcon, ChevronRightIcon } from '../components/Icons';
import InstallCommand from '../components/InstallCommand';
import PageMeta from '../components/PageMeta';
import { graphScenario } from '../components/islands';
import { scenario as lifetime } from '../demos/graph/lifetime';
import { FIRST_PAGE } from '../lib/docs';
import { syncPackageManagerButtons } from '../lib/package-manager';
import { RELEASE } from '../lib/ui';

const Lifetime = graphScenario(lifetime, { compact: true });

interface Row {
  /** The showcase example that proves the row. */
  example: string;
  title: string;
  lead: string;
  href: string;
  link: string;
}

const ROWS: Row[] = [
  {
    example: 'lazy',
    title: 'A write runs nothing yet',
    lead: 'A write marks what depends on it. A computed reruns when something reads it.',
    href: '/docs/propagation',
    link: 'How propagation works',
  },
  {
    example: 'cutoff',
    title: 'Equal results stop early',
    lead: 'A computed that returns the same value ends the update there. Nothing after it runs.',
    href: '/docs/propagation#equal-results-stop-the-update',
    link: 'Equal results',
  },
  {
    example: 'domains',
    title: 'Each domain owns its state',
    lead: 'An atom describes a value. A domain holds it, so tests and server renders start clean.',
    href: '/docs/domains',
    link: 'Domains',
  },
];

const QUESTIONS = [
  {
    question: 'What is the license?',
    answer: 'MIT.',
  },
  {
    question: 'Does it have dependencies?',
    answer: 'No. The package lists none.',
  },
  {
    question: 'Does it need React?',
    answer:
      'No. The core has no framework in it. The atemno/react binding needs React 18 or newer, which is an optional peer dependency.',
  },
  {
    question: 'Does it have types?',
    answer: 'Yes. It is written in TypeScript and ships its declarations.',
  },
  {
    question: 'Is it stable?',
    answer: `It is at ${RELEASE}, before 1.0, so the API can still change. Pin the version you use.`,
  },
];

const COMPARISON = [
  {
    row: 'Where state lives',
    atemno: 'A ReactiveDomain you create',
    jotai: 'A default store, Provider optional',
    recoil: 'A RecoilRoot, required',
  },
  {
    row: 'Atom identity',
    atemno: 'A string name you choose',
    jotai: 'The atom object',
    recoil: 'A string key, unique across the app',
  },
  {
    row: 'State lifetime',
    atemno: 'Released once nothing tracks it',
    jotai: 'As long as the store',
    recoil: 'As long as the root',
  },
  {
    row: 'Maturity',
    atemno: 'Before 1.0, the API can change',
    jotai: 'Stable, widely used',
    recoil: 'No longer under active development',
  },
];

function SectionHead(props: {
  id: string;
  title: string;
  lead?: string;
}): JSX.Element {
  return (
    <header class="section-head">
      <h2 class="row-title" id={props.id}>
        {props.title}
      </h2>
      <Show when={props.lead}>
        <p class="row-lead">{props.lead}</p>
      </Show>
    </header>
  );
}

function Example(props: { id: string }): JSX.Element {
  const example = showcase.find(item => item.id === props.id);
  return (
    <Show when={example}>
      {item => (
        <div class="example" data-single={item().output ? undefined : ''}>
          <div innerHTML={item().input} />
          <Show when={item().output}>
            <div class="example-output" innerHTML={item().output} />
          </Show>
        </div>
      )}
    </Show>
  );
}

export default function Home(): JSX.Element {
  // The install pickers match the stored package manager.
  onSettled(() => {
    syncPackageManagerButtons();
  });

  return (
    <div class="home">
      <PageMeta description="Fine-grained reactive state with lazy computeds. Atoms describe values, a ReactiveDomain holds them, and only what something reads ever reruns." />

      <section class="tile hero" data-tone="ink" aria-labelledby="hero-title">
        <div class="hero-copy">
          <h1 class="hero-title" id="hero-title">
            State that reruns only what you <em>read</em>
          </h1>
          <p class="hero-tagline">
            Atoms and computeds describe state, and a domain holds it. A write
            marks dependents stale, and a computed reruns only when something
            reads it.
          </p>
          <div class="hero-actions">
            <a class="button" data-variant="primary" href={FIRST_PAGE.href}>
              Get started <ArrowRightIcon class="icon-arrow" />
            </a>
            <a class="button" data-variant="quiet" href="/explorer">
              Open the explorer
            </a>
          </div>
          <InstallCommand />
        </div>
        <HeroGraph />
      </section>

      <For each={ROWS}>
        {row => (
          <section aria-labelledby={`row-${row.example}`}>
            <SectionHead
              id={`row-${row.example}`}
              title={row.title}
              lead={row.lead}
            />
            <div class="tile">
              <Example id={row.example} />
              <a class="row-link" href={row.href}>
                {row.link} <ChevronRightIcon />
              </a>
            </div>
          </section>
        )}
      </For>

      <section aria-labelledby="row-lifetime">
        <SectionHead
          id="row-lifetime"
          title="Unused state lets go"
          lead="A node is released once nothing tracks it, so keyed state does not pile up."
        />
        <div class="tile">
          <Lifetime />
          <a class="row-link" href="/docs/node-lifetime">
            Node lifetime <ChevronRightIcon />
          </a>
        </div>
      </section>

      <section aria-labelledby="row-react">
        <SectionHead
          id="row-react"
          title="React hooks and DevTools"
          lead="Hooks read through the nearest domain. Set devtools to list every live node in React DevTools."
        />
        <div class="tile">
          <Example id="react" />
          <a class="row-link" href="/docs/react">
            React binding <ChevronRightIcon />
          </a>
        </div>
      </section>

      <section aria-labelledby="row-compare">
        <SectionHead id="row-compare" title="Next to Jotai and Recoil" />
        <div class="tile">
          <div
            class="cmp"
            role="table"
            aria-label="atemno compared with Jotai and Recoil"
          >
            <div class="cmp-row cmp-head" role="row">
              <span role="columnheader" />
              <span role="columnheader">atemno</span>
              <span role="columnheader">Jotai</span>
              <span role="columnheader">Recoil</span>
            </div>
            <For each={COMPARISON}>
              {item => (
                <div class="cmp-row" role="row">
                  <span class="cmp-name" role="rowheader">
                    {item.row}
                  </span>
                  <span role="cell" data-label="atemno">
                    {item.atemno}
                  </span>
                  <span role="cell" data-label="Jotai">
                    {item.jotai}
                  </span>
                  <span role="cell" data-label="Recoil">
                    {item.recoil}
                  </span>
                </div>
              )}
            </For>
          </div>
          <a class="row-link" href="/docs/comparison">
            Read the comparison <ChevronRightIcon />
          </a>
        </div>
      </section>

      <section aria-labelledby="questions">
        <SectionHead id="questions" title="Questions" />
        <div class="tile" id="faq">
          <div class="faq">
            <For each={QUESTIONS}>
              {item => (
                <details class="faq-item">
                  <summary>
                    <ChevronRightIcon />
                    {item.question}
                  </summary>
                  <p>{item.answer}</p>
                </details>
              )}
            </For>
          </div>
        </div>
      </section>

      <section class="tile cta" data-tone="ink">
        <div class="cta-copy">
          <h2 class="cta-title">Install it. Read your first computed.</h2>
          <div class="hero-actions">
            <a class="button" data-variant="primary" href={FIRST_PAGE.href}>
              Get started <ArrowRightIcon class="icon-arrow" />
            </a>
            <a class="button" data-variant="quiet" href="/explorer">
              Open the explorer
            </a>
          </div>
        </div>
        <InstallCommand />
      </section>
    </div>
  );
}
