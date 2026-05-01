---
title: Promotion
description: Promotion is the only path from ephemeral work to durable storage.
---

Promotion guarantees:

- Human-only operation.
- Selective (hunks/files/all).
- Synthetic commits from accepted changes.
- Baseline conflict checks before apply.

If durable HEAD moved and overlaps touched files, GitTrix raises `BaselineConflictError`.

## Promotion strategies

- `commit`
- `branch`
- `pr`
- `patch`
- `auto` (heuristic + preference resolution)

```mermaid
flowchart TD
  P["Promote session changes\ngittrix promote <session-id>"]
  P --> A["Auto\nGittrix picks the best path"]
  P --> C["Commit\nWrite one clean commit directly"]
  P --> B["Branch\nSend changes to a branch"]
  P --> PR["Pull Request\nOpen a PR (adapter must support PRs)"]
  P --> PT["Patch\nExport as a patch file"]
  P --> BR["Optional: --branch=<name>\nUse with Branch or Pull Request"]
```
