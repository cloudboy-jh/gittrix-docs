---
title: Adapter roadmap
description: Current adapter package status and planned backend support.
---

| Package | Status |
|---|---|
| `@gittrix/adapter-local` | shipped |
| `@gittrix/adapter-github` | shipped (`v0.2-alpha`) |
| `@gittrix/adapter-cloudflare-artifacts` | shipped (`v0.2-alpha`) |
| `@gittrix/adapter-codestorage` | planned, awaiting Code Storage early access |
| `@gittrix/adapter-gitfork` | planned (`v0.3+`) |
| `@gittrix/adapter-git-remote` | planned (`v0.3`) |
| `@gittrix/adapter-gitlab` | planned (`v0.3+`) |

Durable adapters must be git-capable. Ephemeral adapters may use non-git storage when they can expose the session operations GitTrix needs.
