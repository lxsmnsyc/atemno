---
title: Glossary
description: The terms atemno uses with a specific meaning, in alphabetical order.
type: glossary
---

## Action

A function of an action context and a value that reads and writes several sources in one batch. See [actions](./actions.md).

## Atom

A description of a writable value with a name and an initial value. See [atoms](./atoms.md).

## Batch

A span in which observers wait, so they see only the state after the last write. See [propagation](./propagation.md#batching-writes).

## Computed

A description of a value derived from other sources. See [computeds](./computeds.md).

## Description

An atom, computed, proxy atom, resource, producer or lazy atom. It is a plain object that holds no state. See [mental model](./mental-model.md).

## Dirty

The mark on a computed that read something that changed. It reruns before anyone trusts its value. See [propagation](./propagation.md).

## Domain

A `ReactiveDomain`. It holds the values of every description it sees. See [domains](./domains.md).

## Maybe stale

The mark on a computed whose upstream changed, where the dirty computeds decide whether the change reaches it. See [propagation](./propagation.md).

## Node

What a domain creates for a description the first time it sees it. See [node lifetime](./node-lifetime.md).

## Observer

A subscription made with `observe` or `observeWeak`. See [observing](./observing.md).

## Producer

A read-only source fed from outside the domain. See [producers](./producers.md).

## Proxy atom

A derived value that can be written. A write runs your function, which writes to other sources. See [proxy atoms](./proxy-atoms.md).

## Release

The domain dropping a node, and its state, once nothing tracks it. See [node lifetime](./node-lifetime.md).

## Resource

A computed whose computation may return a promise. See [resources](./resources.md).

## Source

Any description a domain can read, such as `ReadableSource<T>`. See [TypeScript](./typescript.md#types).

## Tracker context

The `$` a computation receives. Reads through `$.get` become dependencies. See [computeds](./computeds.md#the-tracker-context).

## Related

- [Mental model](./mental-model.md)
- [API reference](./api.md)
