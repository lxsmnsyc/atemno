---
title: Other frameworks
description: The core has no framework in it. A binding is one subscription feeding one piece of local state.
type: guide
---

## 1. Read, then subscribe

Every demo on this site is plain TypeScript. It reads a value, renders it, and subscribes to write the next one straight into the DOM.

```ts
const output = document.querySelector('output');

function render(value: number) {
  output.textContent = `Count: ${value}`;
}

render(domain.get(count));
const stop = domain.observe(count, render);
```

That is the whole contract a binding needs.

- **Read first.** Subscribing never delivers a value, so the first one comes from `domain.get`.
- **Subscribe for the rest.** The callback runs on every change after it.
- **Unsubscribe when done.** Call what `observe` returned.

## 2. Store the value in framework state

A framework binding swaps `textContent` for the framework's own state. Some state primitives take either a value or an updater function. With those, store the value inside an object, so a source that holds a function is stored and not called.

```ts
// The shape of a binding, in pseudocode for any framework.
const box = createState({ value: domain.get(source) });
const stop = domain.observe(source, next => box.set({ value: next }));
onDispose(stop);
```

[React](./react.md) is the binding that ships, and it is built on exactly this, through `useSyncExternalStore`.

## 3. Unsubscribe when done

The subscription is what keeps the node alive. When it ends and nothing else tracks the node, the domain releases it. See [node lifetime](./node-lifetime.md).

## Related

- [Observing](./observing.md)
- [Node lifetime](./node-lifetime.md)
- [React](./react.md)
