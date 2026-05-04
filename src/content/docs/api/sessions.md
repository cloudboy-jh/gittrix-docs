---
title: Sessions API
description: AgentSession and UserSession are intentionally separated for safety.
---

```ts
interface AgentSession {
  read(path: string): Promise<Uint8Array>
  write(path: string, bytes: Uint8Array): Promise<void>
  delete(path: string): Promise<void>
  commit(message: string): Promise<string>
  writeAndCommit(opts: { files: Record<string, Uint8Array>; message: string }): Promise<string>
  list(path?: string): Promise<ListEntry[]>
  diff(): Promise<string>
  log(): Promise<CommitEntry[]>
}

interface UserSession extends AgentSession {
  promote(opts: PromoteOpts): Promise<PromoteResult>
  discard(): Promise<void>
  extend(ttlMs: number): Promise<void>
  forAgent(): AgentSession
}
```

`AgentSession` has no `promote` method by design.

> **Promotion safety:** Promotion is type-level enforced. `forAgent()` returns a narrowed handle with no `promote` method — the agent literally cannot promote to durable storage. Compile-time safety, not a system prompt.

## Promotion selectors

```ts
type PromoteSelector =
  | { mode: 'all' }
  | { mode: 'files'; files: string[] }

type PromoteStrategy = 'auto' | 'commit' | 'branch' | 'pr' | 'patch'

interface PromoteOpts {
  selector: PromoteSelector
  strategy?: PromoteStrategy
  message?: string
}

interface PromoteResult {
  sha: string
  branch: string
  prUrl?: string
}
```

The current core promotes selected files through the durable adapter's `applyCommit()` method. Hunk-level selectors are not part of the shipped API.
