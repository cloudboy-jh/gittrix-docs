---
title: CLI
description: Gittrix CLI commands for session lifecycle, promotion, and configuration.
---

```bash
# Sessions
gittrix session start "<task>" <durable-path> [branch]
gittrix s start "<task>" <durable-path> [branch]
gittrix session start --task "<task>" --durable <durable-path> [--branch main]
gittrix session list [active|promoted|discarded|expired|all]
gittrix session ls [active|promoted|discarded|expired|all]
gittrix session diff <session-id>
gittrix session log <session-id>
gittrix session evict <session-id>

# Promotion
gittrix promote <session-id> [--files=a,b] [--message "msg"] [--strategy=auto]
gittrix p <session-id> [--files=a,b] [-m "msg"] [-s auto]

# Output
gittrix --json session list all
```

Short flags: `-j`/`--json`, `-t`/`--task`, `-d`/`--durable`, `-b`/`--branch`, `-m`/`--message`, `-f`/`--files`, `-s`/`--strategy`.

The current CLI uses a local durable adapter rooted at the current working directory and local ephemeral sessions under `~/.gittrix/sessions`.
