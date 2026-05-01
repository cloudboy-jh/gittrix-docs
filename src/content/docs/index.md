---
title: GitTrix
description: Ephemeral storage routing for agent workflows with human-controlled promotion.
---

GitTrix is a storage router for AI coding workflows.

Agents work in ephemeral session repos, and accepted changes only move to durable storage when a human explicitly promotes them.

## What you get

- Ephemeral workspace per task
- Agent API with no durable-write path
- Human-only `promote` operation
- Baseline conflict detection before promote
- One clean synthetic commit on durable history
- Pluggable durable and ephemeral adapters

## Storage options

```mermaid
flowchart TD
  A["Gittrix"]

  subgraph Durable[Durable providers]
    DL["Local\n✅ Available"]
    DCF["Cloudflare Artifacts\n🛠️ In progress"]
    DR["Git Remote\n🛠️ Planned"]
    DGH["GitHub\n🛠️ Planned"]
    DGL["GitLab\n🛠️ Planned"]
    DCS["Code Storage\n🛠️ Planned"]
  end

  subgraph Ephemeral[Ephemeral providers]
    EL["Local\n✅ Available"]
    ECF["Cloudflare Artifacts\n✅ Available"]
    EGF["GitFork\n🛠️ Planned"]
    ECS["Code Storage\n🛠️ Planned"]
  end

  A --> Durable
  A --> Ephemeral
```

## Mental model

1. Start a session from durable baseline.
2. Agent edits and commits in ephemeral.
3. Human reviews diff and accepts changes.
4. GitTrix promotes accepted changes to durable.
5. Session gets evicted by policy.
