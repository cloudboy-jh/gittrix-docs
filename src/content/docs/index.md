---
title: Gittrix
description: Ephemeral storage routing for agent workflows with human-controlled promotion.
head:
  - tag: title
    content: Gittrix
---

Gittrix is storage routing for AI coding agents.

Every agent task gets an ephemeral workspace. Durable repos stay clean until a human promotes accepted changes.

Current package: `gittrix@0.1.2` on npm. Current adapter model: split `DurableAdapter` + `EphemeralAdapter` packages from the GitHub repo.

## What you get

- Ephemeral workspace per task
- Agent session API with no `promote` method
- Human-controlled `promote` operation
- Baseline conflict detection before promote
- One clean synthetic commit on durable storage
- Pluggable durable and ephemeral adapters

## Install

Pick the durable adapter for the repo Gittrix writes to, plus an ephemeral adapter for agent workspaces.

```bash
bun add @gittrix/core @gittrix/adapter-local
```

```bash
bun add @gittrix/core @gittrix/adapter-github @gittrix/adapter-local
```

```bash
bun add @gittrix/core @gittrix/adapter-cloudflare-artifacts
```

CLI:

```bash
bun add -g gittrix
```

## Adapter status

```mermaid
flowchart TD
  GT["Gittrix"]

  subgraph Durable[Durable providers]
    DL["Local\nAvailable"]
    DCF["Cloudflare Artifacts\nAvailable"]
    DGH["GitHub\nAvailable"]
    DR["Git Remote\nNot packaged"]
    DGL["GitLab\nPlanned"]
    DCS["Code Storage\nPlanned"]
  end

  subgraph Ephemeral[Ephemeral providers]
    EL["Local\nAvailable"]
    ECF["Cloudflare Artifacts\nAvailable"]
    EGF["GitFork\nPlanned"]
    ECS["Code Storage\nPlanned"]
  end

  GT --> Durable
  GT --> Ephemeral

  classDef available fill:#e8f7ee,stroke:#1f7a47,color:#0f3d25,stroke-width:1px
  classDef progress fill:#fff5e6,stroke:#a35a00,color:#5a3100,stroke-width:1px
  classDef planned fill:#f3f4f6,stroke:#4b5563,color:#1f2937,stroke-width:1px

  class DL,DCF,DGH,EL,ECF available
  class DR progress
  class DGL,DCS,EGF,ECS planned
```

## Mental model

1. Start a session from a durable baseline.
2. Agent reads through overlay storage and writes into ephemeral.
3. Human reviews the session diff.
4. Gittrix promotes selected files to durable.
5. Session gets evicted by policy.
