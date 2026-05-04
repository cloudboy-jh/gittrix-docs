---
title: Local adapters
description: Local durable and ephemeral adapters for filesystem-backed workflows.
---

`@gittrix/adapter-local` supports both durable and ephemeral roles.

## Available adapters

- `LocalDurableAdapter`
- `LocalEphemeralAdapter`

```ts
import { LocalDurableAdapter, LocalEphemeralAdapter } from '@gittrix/adapter-local'

const durable = new LocalDurableAdapter({ path: '/Users/you/code/repo' })
const ephemeral = new LocalEphemeralAdapter({ sessionsRootDir: '/tmp/gittrix-sessions' })
```

## Options

```ts
interface LocalDurableAdapterOptions {
  path: string
  branch?: string
}

interface LocalEphemeralAdapterOptions {
  sessionsRootDir: string
}
```

`LocalFsAdapter` is removed as the primary API and throws at construction. Use `LocalDurableAdapter` plus `LocalEphemeralAdapter`.
