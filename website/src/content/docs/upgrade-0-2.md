---
title: Upgrade from 0.1 to 0.2
description: What changed in atemno 0.2 that can break a 0.1 project, with before and after code. A typical project takes a few minutes.
type: migration
---

## Before you start

- Upgrade with your package manager, for example `pnpm add atemno@latest`.
- The [changelog](https://github.com/lxsmnsyc/atemno/blob/main/packages/atemno/CHANGELOG.md) lists every change.

## Breaking changes

### `AtemnoProvider` is removed

Use `AtemnoDomain` with `initialize` to write the starting state. It builds the domain for you.

Before:

```tsx
const domain = new ReactiveDomain({});
domain.set(user, currentUser);

<AtemnoProvider domain={domain}>
  <App />
</AtemnoProvider>;
```

After:

```tsx
<AtemnoDomain initialize={domain => domain.set(user, currentUser)}>
  <App />
</AtemnoDomain>
```

### `reset` marks a derived source stale

`domain.reset` on a computed, proxy atom or resource no longer runs it straight away. It reruns at once if something observes it, and otherwise on its next read. A rerun that gives an equal value notifies no one. Resetting a source the domain has not evaluated yet does nothing.

### Observers skip equal values

An observer is no longer called with a value equal to the last one it saw. See [observing](./observing.md#equal-values-are-skipped).

### Writes in actions and proxy atoms are batched

Observers now see the state after the whole action, or after every write a proxy atom's `set` makes. See [propagation](./propagation.md#batching-writes).

## Upgrade steps

1. Update the package.
2. Replace each `AtemnoProvider` with `AtemnoDomain` and `initialize`.
3. Run the tests. Look for code that relied on an observer running once per write inside an action, or on `reset` running a computed immediately.

## Related

- [Actions](./actions.md)
- [Observing](./observing.md)
- [React](./react.md)
