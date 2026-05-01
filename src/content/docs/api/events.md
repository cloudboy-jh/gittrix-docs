---
title: Events
description: Read-only event stream for observability across session lifecycle.
---

```ts
gittrix.on('session.start', (e) => {})
gittrix.on('session.write', (e) => {})
gittrix.on('session.commit', (e) => {})
gittrix.on('session.promote', (e) => {})
gittrix.on('session.evict', (e) => {})
gittrix.on('error', (e) => {})
```

Events are observability-only and do not mutate behavior.
