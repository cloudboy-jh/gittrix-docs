---
title: Eviction
description: Sessions are temporary and evicted by TTL or explicit policy.
---

Default policy: `ttlIdleMs: 4h`, `ttlAbsoluteMs: null`, `untilPromote: true`, `manual: false`.

Per-session options:

- `ttlAbsoluteMs`
- `ttlIdleMs`
- `untilPromote`
- `manual`

`gittrix.init()` starts an eviction sweep. The default sweep interval is 5 minutes. `gittrix.close()` stops the sweep timer.

Adapters with native TTL can declare `ttl: true`; others are destroyed by GitTrix during eviction.
