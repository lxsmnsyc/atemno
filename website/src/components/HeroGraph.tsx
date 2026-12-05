import type { JSX } from '@solidjs/web';
import { createMemo, onSettled } from 'solid-js';
import { scenario } from '../demos/graph/cart';
import { createGraph } from '../lib/graph';
import { Stepper } from './GraphControls';
import { GraphView } from './GraphView';

const AUTOPLAY_DELAY = 1600;
const READ_DELAY = 1200;

/**
 * The landing page's graph: the cart scenario on a real domain, with no
 * observer. A write turns what depends on it stale, and only reading `label`
 * reruns the chain it needs. The first render is the end state of one such
 * change, so the page reads the same without script or with reduced motion.
 */
export default function HeroGraph(): JSX.Element {
  const graph = createGraph({
    sources: scenario.sources(),
    hold: scenario.hold,
  });

  const computeds = createMemo(() =>
    graph.snapshot().nodes.filter(node => node.kind === 'computed'),
  );
  const stale = (): boolean =>
    computeds().some(
      node => node.status === 'dirty' || node.status === 'check',
    );

  // The log lists the newest entry first, so the runs since the last write
  // are the run entries before the first write entry.
  const ran = (): number => {
    let total = 0;
    for (const entry of graph.snapshot().log) {
      if (entry.kind === 'write') {
        break;
      }
      if (entry.kind === 'run') {
        total++;
      }
    }
    return total;
  };
  const count = (): number =>
    computeds().filter(node => node.status !== 'idle').length;

  function change(price: number): void {
    graph.write('price', price);
  }

  // End state of one change: the price moved, and `label` was read.
  graph.read('label');
  graph.write('price', 15);
  graph.read('label');

  onSettled(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    // One change and one read, to show the idea. Any touch ends it.
    let stopped = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(
      setTimeout(() => {
        if (!stopped) {
          change(graph.valueOf<number>('price') + 3);
        }
      }, AUTOPLAY_DELAY),
      setTimeout(() => {
        if (!stopped) {
          graph.read('label');
        }
      }, AUTOPLAY_DELAY + READ_DELAY),
    );
    function stop(): void {
      stopped = true;
    }
    const stage = document.querySelector('.hero-stage');
    stage?.addEventListener('pointerdown', stop, { once: true });
    stage?.addEventListener('keydown', stop, { once: true });
    return () => {
      for (const timer of timers) {
        clearTimeout(timer);
      }
      stage?.removeEventListener('pointerdown', stop);
      stage?.removeEventListener('keydown', stop);
    };
  });

  return (
    <div class="stage hero-stage">
      <div class="stage-bar">
        <Stepper
          label="price"
          min={0}
          value={graph.valueOf<number>('price')}
          onChange={change}
        />
        <p class="stage-count" aria-live="polite">
          <strong>{ran()}</strong> of {count()} reran
        </p>
      </div>
      <GraphView
        snapshot={graph.snapshot}
        layout={scenario.layout}
        label="A cart. Price and quantity feed subtotal, which feeds total, which feeds label. Discount reads only coupon."
        compact={true}
      />
      <div class="stage-bar">
        <button
          type="button"
          class="button"
          data-variant={stale() ? 'primary' : undefined}
          data-size="sm"
          onClick={() => {
            graph.read('label');
          }}
        >
          Read label
        </button>
      </div>
    </div>
  );
}
