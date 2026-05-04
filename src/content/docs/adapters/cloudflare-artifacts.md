---
title: Cloudflare Artifacts adapter
description: Cloudflare Artifacts durable and ephemeral adapter usage.
---

`@gittrix/adapter-cloudflare-artifacts` supports both durable and ephemeral roles.

```bash
bun add @gittrix/core @gittrix/adapter-cloudflare-artifacts
```

```ts
import { GitTrix } from '@gittrix/core'
import {
  CloudflareArtifactsDurableAdapter,
  CloudflareArtifactsEphemeralAdapter,
} from '@gittrix/adapter-cloudflare-artifacts'

const gittrix = new GitTrix({
  durable: new CloudflareArtifactsDurableAdapter({
    accountId: process.env.CF_ACCOUNT_ID!,
    apiToken: process.env.CF_API_TOKEN!,
    namespace: 'default',
    repoName: 'app',
    branch: 'main',
  }),
  ephemeral: new CloudflareArtifactsEphemeralAdapter({
    accountId: process.env.CF_ACCOUNT_ID!,
    apiToken: process.env.CF_API_TOKEN!,
    namespace: 'default',
  }),
})
```

Durable options include `accountId`, `apiToken`, `namespace`, `repoName`, `branch`, and `mirrorRoot`.

Ephemeral options include `accountId`, `apiToken`, `namespace`, and `workingRoot`.
