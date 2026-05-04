---
title: glib-code integration
description: How glib-code consumes GitTrix as its storage-routing layer.
---

`glib-code` is the canonical downstream consumer for GitTrix v1.

- Repo: <https://github.com/cloudboy-jh/glib-code>
- Responsibility split: glib-code handles UI and agent loop; GitTrix handles session lifecycle and storage routing.

```ts
const session = await gittrix.startSession({
  task: 'implement feature x',
  durablePath: '/path/to/repo',
  durableBranch: 'main',
})
const agentSession = session.forAgent() // narrowed API, no promote
// agent uses agentSession for read/write/commit
// user reviews diff in glib UI
await session.promote({ selector: { mode: 'all' }, strategy: 'auto', message: 'Promote accepted work' })
```
