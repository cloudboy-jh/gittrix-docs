---
title: Sessions
description: A session is the lifecycle container for one unit of agent work.
---

Session lifecycle:

1. `gittrix.startSession({ task, durablePath, durableBranch })`
2. Gittrix captures durable HEAD as the baseline and initializes an ephemeral workspace.
3. Agent works with `AgentSession` (read/write/delete/list/diff/log).
4. Human-facing UI holds `UserSession`.
5. User reviews diff against baseline.
6. User calls `promote(...)` for selected files or all touched files.
7. Session evicts on policy.

Sessions have stable `sess_*` IDs, metadata version `1`, and can be resumed with `gittrix.getSession(id)` while active.
