---
title: Promotion
description: Promotion is the only path from ephemeral work to durable storage.
---

Promotion guarantees:

- Human-only operation.
- Selective (`all` or explicit file list).
- Synthetic commits from accepted changes.
- Baseline conflict checks before apply.

If durable HEAD moved and overlaps touched files, GitTrix raises `BaselineConflictError`.

## Promotion strategies

The API accepts `auto`, `commit`, `branch`, `pr`, and `patch` as strategy values for compatibility with the promotion model. The current core applies promoted content through the configured durable adapter's `applyCommit()` method.

GitHub PRs are available through `GitHubDurableAdapter.openPullRequest()` after creating or updating a branch with `applyCommit()`.

```mermaid
flowchart TD
  P["Promote session changes\ngittrix promote <session-id>"]

  subgraph Strategies[Promotion strategies]
    A["Auto\nStored on metadata"]
    C["Commit\napplyCommit()"]
    B["Branch\napplyCommit({ branch })"]
    PR["Pull Request\nGitHub helper"]
    PT["Patch\nStrategy value only"]
  end

  BR["Optional flag\n--branch=<name>"]

  P --> A
  P --> C
  P --> B
  P --> PR
  P --> PT
  B -. optional .-> BR
  PR -. optional .-> BR

  classDef command fill:#eef4ff,stroke:#2855a6,color:#10284f,stroke-width:1px
  classDef strategy fill:#f7f7f8,stroke:#374151,color:#111827,stroke-width:1px
  classDef option fill:#fff7ed,stroke:#9a3412,color:#7c2d12,stroke-width:1px

  class P command
  class A,C,B,PR,PT strategy
  class BR option
```
