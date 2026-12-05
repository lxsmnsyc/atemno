---
title: API
description: Every export of atemno and atemno/react, with signatures. Sorted in the order of the entry files.
type: reference
---

## atemno

### Describing state

```ts
function atom<T>(name: string, initialValue: T, isEqual?: IsEqual<T>): Atom<T>;
function lazyAtom<T>(
  name: string,
  initialValue: () => T,
  isEqual?: IsEqual<T>,
): LazyAtom<T>;
function computed<T>(
  name: string,
  compute: Computation<T>,
  isEqual?: IsEqual<T>,
): Computed<T>;
function proxy<T>(name: string, options: ProxyAtomOptions<T>): ProxyAtom<T>;
function resource<T>(
  name: string,
  compute: ResourceComputation<T>,
  options?: IsEqual<T> | ResourceOptions<T>,
): Resource<T>;
function producer<T>(
  name: string,
  initialValue: T,
  setup: ProducerSetup<T>,
  isEqual?: IsEqual<T>,
): Producer<T>;
function action<T, R>(callback: Action<T, R>): Action<T, R>;
```

| Export       | Description                                                       | Page                         |
| ------------ | ----------------------------------------------------------------- | ---------------------------- |
| `atom`       | A writable value. `isEqual` defaults to strict equality, with `NaN` equal to `NaN`. | [Atoms](./atoms.md)          |
| `lazyAtom`   | A writable value whose initial value is built on first use, once per domain. | [Lazy atoms](./lazy-atoms.md) |
| `computed`   | A value derived from other sources. Lazy and cached.              | [Computeds](./computeds.md)  |
| `proxy`      | A derived value that can be written. `options` is `{ get, set, isEqual? }`. | [Proxy atoms](./proxy-atoms.md) |
| `resource`   | A derived value whose computation may return a promise. `options` is an equality check or `{ isEqual?, keepPrevious? }`. | [Resources](./resources.md) |
| `producer`   | A read-only value fed from outside the domain. `setup(set, get)` returns a function that stops the feed. | [Producers](./producers.md) |
| `action`     | Returns its argument, typed. A domain binds it with `getAction`.  | [Actions](./actions.md)      |

### Errors

| Export                  | Description                                                                                          |
| ----------------------- | ---------------------------------------------------------------------------------------------------- |
| `ResourceNotReadyError` | Thrown when reading a pending resource. Its `request` property is the promise. Extends `Error`.      |

### Async helpers

```ts
function toResult<T>(source: ReadableSource<T>): Computed<Result<T>>;
function isPending(source: ReadableSource<any>): Computed<boolean>;
function isRefreshing(source: ReadableSource<any>): Computed<boolean>;
function waitForNone<S extends readonly ReadableSource<any>[]>(
  sources: S,
): Computed<Results<S>>;
function waitForAll<S extends readonly ReadableSource<any>[]>(
  sources: S,
): Computed<Values<S>>;
function waitForAny<T>(sources: readonly ReadableSource<T>[]): Computed<T>;
function waitForRace<T>(sources: readonly ReadableSource<T>[]): Computed<T>;
```

[Async helpers](./async-helpers.md) says what each one holds and when it is pending.

### Factories

```ts
function atomFactory<Key, T>(
  name: string,
  options: AtomFactoryOptions<Key, T>,
): (key: Key) => Atom<T>;
function computedFactory<Key, T>(
  name: string,
  options: ComputedFactoryOptions<Key, T>,
): (key: Key) => Computed<T>;
```

`options` takes `key`, `value` (or `computed`), `isEqual` and `limit`. See [keyed state](./keyed-state.md).

### ReactiveDomain

```ts
class ReactiveDomain {
  constructor(options: ReactiveDomainOptions);
}
```

`ReactiveDomainOptions` has `onError`, `onCreate`, `onUpdate` and `onDestroy`. See [domains](./domains.md#options).

| Method                                    | Description                                                            |
| ----------------------------------------- | ---------------------------------------------------------------------- |
| `get(source)`                             | Reads any source, creating its node if needed.                         |
| `set(source, value)`                      | Writes an atom, lazy atom or proxy atom.                               |
| `reset(source)`                           | Restores an initial value, or makes a derived source run again.        |
| `observe(source, callback, options?)`     | Subscribes. Returns a function that unsubscribes. `options` is `{ onError? }`. |
| `observeWeak(source, callback, options?)` | Subscribes without keeping the source alive.                           |
| `batch(callback)`                         | Holds observers back until the callback returns. Returns its result.   |
| `getAction(action)`                       | Binds an action to this domain.                                        |
| `destroyAtom(source)`                     | Releases one atom's node.                                              |
| `destroyLazyAtom(source)`                 | Releases one lazy atom's node.                                         |
| `destroyComputed(source)`                 | Releases a computed's, proxy atom's or resource's node.                |
| `destroyProducer(source)`                 | Stops a producer and releases its node.                                |
| `destroy()`                               | Tears down the domain. Later reads throw, and writes are ignored.      |

### Types

The entry point exports the types listed in [TypeScript](./typescript.md#types).

## atemno/react

| Export                     | Description                                                                              |
| -------------------------- | ---------------------------------------------------------------------------------------- |
| `AtemnoDomain`             | Builds a domain, supplies it, and tracks its graph. Props: the domain options, `devtools`, `initialize` and `children`. |
| `AtemnoGraph`              | Renders the graph as elements for React DevTools.                                        |
| `useAtemnoDomain()`        | Returns the nearest domain. Throws without an `AtemnoDomain` above it.                   |
| `useAtomValue(source)`     | Reads an atom, lazy atom or proxy atom.                                                  |
| `useComputedValue(source)` | Reads a computed, proxy atom or resource. Suspends while a resource is pending.          |
| `useSetAtom(source)`       | Returns a setter, without subscribing. The setter takes a value or an updater function.  |
| `useAtomState(source)`     | Returns `[value, setter]`.                                                               |
| `useResetSource(source)`   | Returns a callback that resets the source.                                               |
| `useAction(action)`        | Binds an action to the nearest domain.                                                   |
| `useAtemnoGraph()`         | Returns every live node with its state, as `AtemnoNodeSnapshot[]`.                       |

See [React hooks](./react-hooks.md) and [devtools graph](./react-devtools.md).

## Related

- [Mental model](./mental-model.md)
- [TypeScript](./typescript.md)
- [Compared with Jotai and Recoil](./comparison.md)
