---
title: Code Storage adapter
description: Code Storage adapter package status and current limitations.
---

Package:

```txt
@gittrix/adapter-codestorage@0.3.0-alpha.1
```

Current status:

```txt
Scaffolded, awaiting Code Storage early access.
```

The package exists and exports durable and ephemeral adapter classes, but it is not ready for production use.

Every operation currently throws `ADAPTER_UNAVAILABLE` with:

```txt
Code Storage adapter pending early access
```

## Classes

```ts
CodeStorageDurableAdapter
CodeStorageEphemeralAdapter
```

## Options

```ts
interface CodeStorageDurableOptions {
  namespace: string
  repo: string
  branch?: string
}

interface CodeStorageEphemeralOptions {
  namespace: string
}
```

## Declared capabilities

The scaffold declares git, push, fetch, history, and ttl capability with edge latency.

Those declarations describe the intended adapter shape. They do not mean the adapter is usable today.
