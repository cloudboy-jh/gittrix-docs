---
title: Adapter overview
description: Matrix of durable and ephemeral provider support across adapter packages.
---

| Package | Durable | Ephemeral | Status |
|---|---|---|---|
| `@gittrix/adapter-local` | ✅ | ✅ | v0.1 shipped |
| `@gittrix/adapter-cloudflare-artifacts` | ✅ | ✅ | v0.2 target |
| `@gittrix/adapter-git-remote` | ✅ | ⚠️ optional | v0.3 target |
| `@gittrix/adapter-github` | ✅ | ❌ | v0.3+ target |
| `@gittrix/adapter-gitlab` | ✅ | ❌ | v0.3+ target |
| `@gittrix/adapter-codestorage` | ✅ | ✅ | v0.3 target |
| `@gittrix/adapter-gitfork` | ❌ | ✅ | v0.3 target |

Durable must always be git-capable. Ephemeral may be non-git.
