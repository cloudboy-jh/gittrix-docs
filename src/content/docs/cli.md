---
title: CLI
description: Gittrix CLI commands for session lifecycle, promotion, and configuration.
---

```bash
# Sessions
gittrix session start --task "<description>" [--ephemeral=<adapter>] [--ttl=<duration>]
gittrix session list [--status=active|expired|all]
gittrix session diff <session-id>
gittrix session log <session-id>
gittrix session evict <session-id>

# Promotion
gittrix promote <session-id> [--strategy=auto|commit|branch|pr|patch] [--branch=<name>]

# Configuration
gittrix config set <key> <value>
gittrix config get <key>
gittrix config list
```

CLI metadata lives under `~/.gittrix/`.
