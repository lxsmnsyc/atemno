---
title: Troubleshooting
description: Symptoms you can meet while using atemno, each with its cause and fix.
type: troubleshooting
---

## The state is back at its initial value after a component unmounted

**Cause.** A domain releases a node once nothing tracks it. If the unmounted component was the only reader of an atom, its state went with it.

**Fix.** Hold a subscription somewhere that outlives the components.

```ts
const keep = domain.observe(count, () => {});
```

See [node lifetime](./node-lifetime.md).

## `ResourceNotReadyError: Resource is not yet ready.`

**Cause.** You read a pending [resource](./resources.md), or a computed that reads one, outside `Suspense`. The error's `request` property is the promise.

**Fix.** Choose one of these.

- In React, put a `Suspense` boundary above the component.
- Outside React, read `domain.get(toResult(source))`, which never throws.
- Create the resource with `keepPrevious` to avoid a pending state after the first run.

## `Attempt to perform actions in a dead ReactiveDomain.`

**Cause.** Something read or subscribed to a domain after `domain.destroy()`. Writes to a destroyed domain are ignored without an error.

**Fix.** Stop using the domain once you destroy it, or create a new one. `AtemnoDomain` does not destroy its domain on unmount, so this error does not come from it.

## `useAtemnoDomain requires an AtemnoDomain above it.`

**Cause.** A hook ran outside an `AtemnoDomain`. `useAtemnoGraph` throws the same way, with its own name in the message.

**Fix.** Render the component inside `AtemnoDomain`. In tests, wrap it as shown in [testing](./testing.md#4-test-react-components).

## A computed is typed `unknown`

**Cause.** `computed` cannot infer its type from the callback.

**Fix.** Pass the type argument: `computed<number>('double', ...)`. See [TypeScript](./typescript.md).

## `domain.get` returns an old value after `domain.set`

**Cause.** Usually the computation did not read the atom through the tracker context. Computeds are lazy, so a stale mark alone is not a cause. The computed reruns on the next read.

**Fix.** Read every dependency through `$.get`. A read after an `await` is not tracked. See [resources](./resources.md#only-reads-before-the-first-await-are-tracked).

## An observer is not called when I subscribe

**Cause.** `observe` calls back only on changes after you subscribe.

**Fix.** Read the current value with `domain.get` first. See [observing](./observing.md#subscribing-does-not-call-back).

## An observer is not called while a resource loads

**Cause.** A pending source is not an error and not a value, so the observer waits for the resource to settle.

**Fix.** Observe `toResult(source)` to see every state. See [async helpers](./async-helpers.md).

## Two atoms share one value

**Cause.** A domain finds a node by name. Two atoms with the same name are one node, and the second initial value is ignored.

**Fix.** Give every atom a unique name. For one atom per key, use a [factory](./keyed-state.md).

## The `Suspense` fallback shows again when a dependency changes

**Cause.** A resource that reruns is pending again. `startTransition` does not help, because the hooks read through `useSyncExternalStore`.

**Fix.** Create the resource with `keepPrevious`, and show a smaller loading state with `isRefreshing`. See [React hooks](./react-hooks.md#resources-and-suspense).

## Related

- [Node lifetime](./node-lifetime.md)
- [Errors](./errors.md)
- [Mental model](./mental-model.md)
- [Upgrade from 0.1 to 0.2](./upgrade-0-2.md)
