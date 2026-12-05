---
title: Async helpers
description: toResult, isPending, isRefreshing and the waitFor helpers turn the state of one or more resources into a computed you can read without catching a ResourceNotReadyError.
type: concept
requires: [resources.md]
---

## Why they exist

Reading a pending [resource](./resources.md) throws. That is right for Suspense and awkward everywhere else. Each helper takes sources and returns a computed, which you read like any other: `$.get`, `domain.get` or `useComputedValue`.

```ts
import { computed, waitForAll } from 'atemno';

const profile = computed<string>('profile', $ => {
  const [owner, prefs] = $.get(waitForAll([account, settings]));
  return `${owner.name} (${prefs.theme})`;
});
```

## Which one to use

| Helper                 | Holds                                          | Pending while                    | Throws                                  |
| ---------------------- | ---------------------------------------------- | -------------------------------- | --------------------------------------- |
| `toResult(source)`     | `{ type, value }` or `{ type, request }`       | never, it reports it             | never                                   |
| `isPending(source)`    | whether the source is pending                  | never, it reports it             | never                                   |
| `isRefreshing(source)` | whether a `keepPrevious` resource is rerunning | never, it reports it             | never                                   |
| `waitForNone(sources)` | one result per source                          | never, it reports it             | never                                   |
| `waitForAll(sources)`  | every value                                    | any is pending                   | an `AggregateError` if any failed       |
| `waitForAny(sources)`  | the first value, in list order, that resolved  | none resolved and any is pending | an `AggregateError` if all failed       |
| `waitForRace(sources)` | the first outcome, in list order, that settled | all are pending                  | the error, if that outcome is a failure |

- A `Result` is `{ type: 'pending', request }`, `{ type: 'success', value }` or `{ type: 'failure', value }`.
- `isPending` is false for a source that failed. Use `toResult` to tell a failure apart.
- `isRefreshing` is true only for a resource created with `keepPrevious`. Its reads succeed while it reruns, so `isPending` stays false.
- `waitForAll` waits until every source has settled, then throws the `AggregateError` of every failure.

## Naming and caching

Each call with the same sources returns the same description, named after them, such as `waitForAll(resource:account, resource:settings)`. That keeps it cheap to call during render, and readable in the [devtools graph](./react-devtools.md).

## Related

- [Resources](./resources.md)
- [React hooks](./react-hooks.md#resources-and-suspense)
- [API reference](./api.md#async-helpers)
