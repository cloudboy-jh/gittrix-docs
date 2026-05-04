# gittrix-docs

Standalone docs site for [Gittrix](https://github.com/cloudboy-jh/gittrix).

The docs should track the current published/repo state:

- npm package: `gittrix@0.1.2`
- repo: `cloudboy-jh/gittrix`
- runtime/package manager: Bun
- core API package: `@gittrix/core`
- current adapter model: split `DurableAdapter` and `EphemeralAdapter`

## Site stack

- Astro + `@astrojs/starlight`
- `starlight-theme-black`
- `astro-mermaid`
- Cloudflare Pages target: `gittrix.dev`

## Current Gittrix packages

| Package | Role | Status |
|---|---|---|
| `gittrix` | CLI | available, `0.1.2` |
| `@gittrix/core` | library API | available, `0.1.0` |
| `@gittrix/adapter-local` | durable + ephemeral | available, `0.1.0` |
| `@gittrix/adapter-github` | durable | available, `0.2.0-alpha.1` |
| `@gittrix/adapter-cloudflare-artifacts` | durable + ephemeral | available, `0.2.0-alpha.1` |

## Core API facts

`GitTrix` is constructed with one durable adapter and one ephemeral adapter:

```ts
new GitTrix({
  durable,
  ephemeral,
  storeDir,
  defaultEviction,
  evictionSweepIntervalMs,
})
```

Sessions start with:

```ts
await gittrix.startSession({
  task,
  durablePath,
  durableBranch,
  eviction,
})
```

Promotion selectors are:

```ts
{ mode: 'all' }
{ mode: 'files', files: string[] }
```

Hunk selectors are not in the shipped API.

## Adapter facts

Shared capabilities currently are:

```ts
interface AdapterCapabilities {
  git: boolean
  push: boolean
  fetch: boolean
  history: boolean
  ttl: boolean
  maxBlobSize?: number
  latencyClass: 'local' | 'edge' | 'regional'
}
```

There is no shared `pr` capability field. GitHub PR creation exists as `GitHubDurableAdapter.openPullRequest()`.

## Docs maintenance rules

- Use `sessionsRootDir`, not `baseDir`, for `LocalEphemeralAdapter`.
- Use `selector: { mode: 'all' }`, not `selector: { all: true }`.
- Use `ttlIdleMs`, `ttlAbsoluteMs`, and `untilPromote`, not snake_case or duration strings.
- Do not describe Cloudflare Artifacts or GitHub adapters as planned; both are available in the current repo.
- Do not document CLI config commands unless they exist in `packages/cli/src/index.ts`.

## Validation

```bash
npm run build
```

The build must pass and sidebar links must resolve.
