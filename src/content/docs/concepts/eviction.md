---
title: Eviction
description: Sessions are temporary and evicted by TTL or explicit policy.
---

Default policy: `ttl_idle: 4h + until_promote: true`.

Per-session options:

- `ttl_absolute`
- `ttl_idle`
- `until_promote`
- `manual`

Adapters with native TTL can self-expire. Others are evicted by GitTrix's eviction daemon.
