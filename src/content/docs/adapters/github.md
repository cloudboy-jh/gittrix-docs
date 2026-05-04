---
title: GitHub adapter
description: GitHub durable adapter usage and pull request helper.
---

`@gittrix/adapter-github` is a durable adapter. Pair it with a separate ephemeral adapter, usually local.

```bash
bun add @gittrix/core @gittrix/adapter-github @gittrix/adapter-local
```

```ts
import { GitTrix } from '@gittrix/core'
import { GitHubDurableAdapter } from '@gittrix/adapter-github'
import { LocalEphemeralAdapter } from '@gittrix/adapter-local'

const durable = new GitHubDurableAdapter({
  owner: 'acme',
  repo: 'app',
  branch: 'main',
  token: process.env.GITHUB_TOKEN,
})

const gittrix = new GitTrix({
  durable,
  ephemeral: new LocalEphemeralAdapter({ sessionsRootDir: '/tmp/gittrix-sessions' }),
})
```

## Options

```ts
interface GitHubDurableAdapterOptions {
  owner: string
  repo: string
  branch?: string
  token?: string
  tokenProvider?: () => Promise<string> | string
  mirrorRoot?: string
  remoteUrl?: string
  apiBaseUrl?: string
  gitUserName?: string
  gitUserEmail?: string
}
```

Token permissions:

- Contents: read/write for commits and pushes
- Pull requests: read/write if you call `openPullRequest()`

## Open a pull request

```ts
const result = await durable.applyCommit({
  branch: 'gittrix/update-docs',
  message: 'docs: update readme',
  files: {
    'README.md': new TextEncoder().encode('# Updated\n'),
  },
})

const pr = await durable.openPullRequest({
  title: 'Update docs',
  head: result.branch,
  base: 'main',
  body: 'Promoted from a Gittrix session.',
})

console.log(pr.url)
```
