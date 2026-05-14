---
title: Adapter status
description: Current adapter package status.
---

This page is kept for old links. Use [Adapter overview](/adapters/overview/) for the current matrix.

| Package | Version | Durable | Ephemeral | Current status |
| --- | ---: | --- | --- | --- |
| `@gittrix/adapter-local` | `0.1.4` | yes | yes | implemented |
| `@gittrix/adapter-github` | `0.2.0-alpha.2` | yes | no | implemented |
| `@gittrix/adapter-cloudflare-artifacts` | `0.2.0-alpha.2` | yes | yes | implemented |
| `@gittrix/adapter-codestorage` | `0.3.0-alpha.1` | yes | yes | scaffold only; throws `ADAPTER_UNAVAILABLE` until early access |

Durable adapters must be git-capable. Ephemeral adapters may be local, remote, git-backed, or non-git depending on adapter support.
