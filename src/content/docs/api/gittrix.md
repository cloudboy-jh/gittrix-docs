---
title: GitTrix API
description: Core library API for starting sessions, diffing, and promotion.
---

## Constructor

```ts
import { GitTrix } from '@gittrix/core'
import { LocalDurableAdapter, LocalEphemeralAdapter } from '@gittrix/adapter-local'

const gittrix = new GitTrix({
  durable: new LocalDurableAdapter({ path: '/path/to/repo', branch: 'main' }),
  ephemeral: new LocalEphemeralAdapter({ sessionsRootDir: '/tmp/gittrix-sessions' }),
  storeDir: '/tmp/gittrix-store',
  defaultEviction: { ttlIdleMs: 4 * 60 * 60 * 1000, untilPromote: true },
  evictionSweepIntervalMs: 5 * 60 * 1000,
})
```

`GitTrixOptions`:

```ts
interface GitTrixOptions {
  durable: DurableAdapter
  ephemeral: EphemeralAdapter
  storeDir?: string
  defaultEviction?: Partial<EvictionPolicy>
  evictionSweepIntervalMs?: number
}
```

## Lifecycle

```ts
await gittrix.init()

const session = await gittrix.startSession({
  task: 'add login flow',
  durablePath: '/path/to/repo',
  durableBranch: 'main',
})

const activeAgain = await gittrix.getSession(session.id)
const sessions = await gittrix.listSessions()

const diff = await session.diff()
const result = await session.promote({
  selector: { mode: 'all' },
  message: 'Add login flow',
})

await gittrix.close()
```

## Session options

```ts
interface StartSessionOpts {
  task: string
  durablePath: string
  durableBranch?: string
  eviction?: Partial<EvictionPolicy>
}
```

The current implementation records `durablePath` into the session ref. The configured durable adapter still controls the actual durable backend.
