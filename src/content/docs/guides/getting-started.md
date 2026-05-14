---
title: Getting started
description: Install Gittrix, create your first session, and run your first promotion.
---

This page is kept for old links. Use [Quickstart](/quickstart/) for the current version.

## Install

```bash
bun add @gittrix/core @gittrix/adapter-local
```

For the CLI:

```bash
bun add -g gittrix
```

## Start a local session

```ts
import { GitTrix } from '@gittrix/core'
import { LocalDurableAdapter, LocalEphemeralAdapter } from '@gittrix/adapter-local'

const gittrix = new GitTrix({
  durable: new LocalDurableAdapter({ path: '/path/to/repo', branch: 'main' }),
  ephemeral: new LocalEphemeralAdapter({ sessionsRootDir: '/tmp/gittrix-sessions' }),
})

await gittrix.init()

const session = await gittrix.startSession({
  task: 'first task',
  durablePath: '/path/to/repo',
  durableBranch: 'main',
})
```

## Write through the agent API

```ts
const agent = session.forAgent()
await agent.write('README.md', new TextEncoder().encode('# Updated\n'))
await agent.commit('agent draft')
```

`agent` has no `promote` method. Promotion stays on the user-facing session.

## Review and promote

```ts
const diff = await session.diff()
console.log(diff)

const result = await session.promote({
  selector: { mode: 'all' },
  message: 'Apply first session changes',
})

console.log(result.sha)

await gittrix.close()
```

Promotion is human-controlled and is the only route to durable history.

Current core `agent.commit()` returns a synthetic ephemeral ID. It is not a durable git commit SHA.
