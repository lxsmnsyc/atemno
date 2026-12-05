---
title: Computeds
description: A computed derives a value from other sources. Whatever it reads through the tracker context becomes a dependency.
type: concept
---

## Creating one

```ts
import { atom, computed, ReactiveDomain } from 'atemno';

const domain = new ReactiveDomain({});
const count = atom('count', 1);
const double = computed<number>('double', $ => $.get(count) * 2);

domain.get(double); // 2

domain.set(count, 5);
domain.get(double); // 10
```

`$` is the tracker context. Reading through `$.get` is what makes a source a dependency. Pass the type argument, because a computed cannot infer it. [TypeScript](./typescript.md) explains why.

:::demo full-name
`initials` is derived from `full`, which is derived from two atoms. Type in either field.
:::

## Lazy and cached

Writing to `count` marks `double` stale. It does not run it. `double` reruns on its next read, or during the write if something [observes](./observing.md) it. Reading twice with no change in between runs it once.

[Propagation](./propagation.md) shows this on a live graph.

## The tracker context

| Member               | Does                                                                         |
| -------------------- | ---------------------------------------------------------------------------- |
| `$.get(source)`      | Reads a source and records it as a dependency.                               |
| `$.peek(source)`     | Reads a source without making it a dependency.                               |
| `$.set(source, value)` | Writes an atom, lazy atom or proxy atom.                                   |
| `$.reset(source)`    | Resets a source, as `domain.reset` does.                                     |
| `$.onCleanup(fn)`    | Registers work to run before the next run, or when the node is released.     |
| `$.previous`         | The last successful result, as `{ value }`, or `undefined` on the first run. |

## The previous value

```ts
const total = computed<number>('total', $ => {
  const next = $.get(count);
  return $.previous ? $.previous.value + next : next;
});
```

## Cleanups

`$.onCleanup` runs before the computed runs again, and when the domain releases the node. Use it to undo whatever the last run set up.

```ts
const interval = atom('interval', 1000);

const timer = computed<number>('timer', $ => {
  const id = setInterval(tick, $.get(interval));
  $.onCleanup(() => clearInterval(id));
  return id;
});
```

## Forcing a rerun

`domain.reset(double)` runs a computed again even if nothing it read has changed. Use it when the computation reads something atemno does not track, such as the clock.

```ts
const now = computed<number>('now', () => Date.now());

domain.reset(now);
```

- If something observes the computed, it reruns straight away, and readers are updated if the value changed.
- Otherwise it is only marked stale, and reruns on its next read.
- A computed this domain has not evaluated yet is left alone.

## Errors

A computed that throws stores the error and rethrows it on every read. See [errors](./errors.md).

## Related

- [Proxy atoms](./proxy-atoms.md)
- [Dynamic dependencies](./dynamic-dependencies.md)
- [Propagation](./propagation.md)
- [TypeScript](./typescript.md)
