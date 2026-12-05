---
title: TypeScript
description: atom infers its type. computed cannot, so pass the type argument. Every public type is exported.
type: reference
---

## Atoms infer

```ts
const count = atom('count', 0); // Atom<number>
const theme = lazyAtom('theme', () => 'light'); // LazyAtom<string>
const width = producer('width', 0, set => {
  set(window.innerWidth);
}); // Producer<number>
```

## Computeds need the type argument

```ts
const double = computed<number>('double', $ => $.get(count) * 2);
```

Without it a computed resolves to `Computed<unknown>`, and every read of it is `unknown`. The type parameter appears both in the callback's argument, through `$.previous`, and in its return type, so TypeScript cannot infer it from the body.

`proxy<T>` and `resource<T>` have the same rule.

## Types

Sources:

| Type                                           | Is                                                                      |
| ---------------------------------------------- | ----------------------------------------------------------------------- |
| `Atom<T>`, `LazyAtom<T>`, `Computed<T>`        | The descriptions `atom`, `lazyAtom` and `computed` return.              |
| `ProxyAtom<T>`, `Resource<T>`, `Producer<T>`   | The descriptions `proxy`, `resource` and `producer` return.             |
| `ReadableSource<T>`                            | Any of the six. What `domain.get`, `domain.observe` and `$.get` accept. |
| `WritableSource<T>`                            | An atom, lazy atom or proxy atom. What `domain.set` accepts.            |
| `DerivedSource<T>`                             | A computed, proxy atom or resource.                                     |

Contexts and callbacks:

| Type                                 | Is                                                                       |
| ------------------------------------ | ------------------------------------------------------------------------ |
| `TrackerContext<T>`                  | The `$` a computation receives.                                          |
| `ActionContext`                      | The `$` an action and a proxy atom's `set` receive.                      |
| `Computation<T>`                     | The function you pass to `computed`, and to a proxy atom's `get`.        |
| `ResourceComputation<T>`             | A `Computation<T>` that may return a promise.                            |
| `ProxyWrite<T>`                      | A proxy atom's `set` function.                                           |
| `ProducerSetup<T>`                   | The function you pass to `producer`.                                     |
| `Action<T, R>`, `NormalAction<T, R>` | An action before and after binding.                                      |
| `IsEqual<T>`                         | An equality check.                                                       |
| `Cleanup`                            | A function that undoes something, such as what `observe` returns.        |
| `Ref<T>`                             | `{ value }`, the shape of `$.previous`.                                  |

Options:

| Type                                                    | Is                                                |
| ------------------------------------------------------- | ------------------------------------------------- |
| `ReactiveDomainOptions`                                 | What the domain constructor takes.                |
| `ObserveOptions`                                        | The third argument of `observe` and `observeWeak`. |
| `ProxyAtomOptions<T>`                                   | What `proxy` takes.                               |
| `ResourceOptions<T>`                                    | The `isEqual` and `keepPrevious` options.         |
| `AtomFactoryOptions<Key, T>`, `ComputedFactoryOptions<Key, T>` | What the factories take.                   |

Results:

| Type                  | Is                                                                                 |
| --------------------- | ---------------------------------------------------------------------------------- |
| `Result<T>`           | `{ type: 'pending', request }`, `{ type: 'success', value }` or `{ type: 'failure', value }`. |
| `Results<S>`          | One `Result` per source in the tuple `S`. What `waitForNone` holds.                |
| `Values<S>`           | One value per source in the tuple `S`. What `waitForAll` holds.                    |

`atemno/react` also exports `AtemnoDomainProps`, `AtemnoNodeSnapshot`, `AtemnoNodeKind`, `AtomUpdate<T>` and `AtomSetter<T>`.

## Related

- [API reference](./api.md)
- [Computeds](./computeds.md)
- [Async helpers](./async-helpers.md)
