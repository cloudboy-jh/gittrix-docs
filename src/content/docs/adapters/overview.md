---
title: Adapter overview
description: Matrix of durable and ephemeral provider support across adapter packages.
---

| Package | Durable | Ephemeral | Status |
|---|---|---|---|
| `@gittrix/adapter-local` | ✅ | ✅ | available |
| `@gittrix/adapter-cloudflare-artifacts` | ✅ | ✅ | available |
| `@gittrix/adapter-github` | ✅ | ❌ | available |
| `@gittrix/adapter-git-remote` | ❌ | ❌ | not packaged |
| `@gittrix/adapter-gitlab` | ❌ | ❌ | planned |
| `@gittrix/adapter-codestorage` | ❌ | ❌ | planned |
| `@gittrix/adapter-gitfork` | ❌ | ❌ | planned |

Durable must always be git-capable. Ephemeral may be non-git.

Published package versions in the current repo snapshot:

- `@gittrix/core@0.1.0`
- `@gittrix/adapter-local@0.1.0`
- `@gittrix/adapter-github@0.2.0-alpha.1`
- `@gittrix/adapter-cloudflare-artifacts@0.2.0-alpha.1`
- `gittrix@0.1.2`
