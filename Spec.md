# gittrix-docs

Standalone docs site for GitTrix. Separate repo from the library.

## Goals

- Static Astro Starlight site with `starlight-theme-black`
- Markdown-first, content sourced from gittrix's SPEC.md and README.md
- Mermaid diagrams supported
- Deploys to Cloudflare Pages at gittrix.dev

## Stack

- Astro + `@astrojs/starlight`
- `starlight-theme-black`
- `astro-mermaid`
- Bun

## Steps

### 1. Scaffold

```bash
bun create astro@latest gittrix-docs -- --template starlight --install --typescript strict
cd gittrix-docs
bun add starlight-theme-black astro-mermaid
git init
```

Confirm `bun run dev` starts the default Starlight site on `:4321`.

### 2. Configure

Replace `astro.config.mjs`:

```js
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import starlightThemeBlack from 'starlight-theme-black'
import astroMermaid from 'astro-mermaid'

export default defineConfig({
  site: 'https://gittrix.dev',
  integrations: [
    astroMermaid(),
    starlight({
      title: 'GitTrix',
      social: {
        github: 'https://github.com/cloudboy-jh/gittrix',
      },
      plugins: [starlightThemeBlack()],
      sidebar: [
        { label: 'Introduction', link: '/' },
        { label: 'Why GitTrix', link: '/why/' },
        { label: 'Getting Started', link: '/guides/getting-started/' },
        {
          label: 'Concepts',
          items: [
            { label: 'Sessions', link: '/concepts/sessions/' },
            { label: 'Adapters', link: '/concepts/adapters/' },
            { label: 'Overlay reads', link: '/concepts/overlay-reads/' },
            { label: 'Promotion', link: '/concepts/promotion/' },
            { label: 'Eviction', link: '/concepts/eviction/' },
          ],
        },
        {
          label: 'API Reference',
          items: [
            { label: 'GitTrix', link: '/api/gittrix/' },
            { label: 'Sessions', link: '/api/sessions/' },
            { label: 'Errors', link: '/api/errors/' },
            { label: 'Events', link: '/api/events/' },
          ],
        },
        {
          label: 'Adapters',
          items: [
            { label: 'Overview', link: '/adapters/overview/' },
            { label: 'Local', link: '/adapters/local/' },
            { label: 'Cloudflare Artifacts', link: '/adapters/cloudflare-artifacts/' },
          ],
        },
        { label: 'CLI', link: '/cli/' },
        {
          label: 'Guides',
          items: [
            { label: 'glib-code integration', link: '/guides/glib-integration/' },
            { label: 'Building an adapter', link: '/guides/building-an-adapter/' },
          ],
        },
      ],
    }),
  ],
})
```

Check `starlight-theme-black` README for any extra config it expects. Adapt if needed.

### 3. Content

Delete every starter file under `src/content/docs/` from the template.

Create the pages below. Each gets Starlight frontmatter:

```md
---
title: <Title>
description: <One-sentence summary>
---
```

Source content from the gittrix repo's SPEC.md and README.md. They're not in this repo — fetch them from https://github.com/cloudboy-jh/gittrix or copy them in manually before starting. Edit lightly so each page reads standalone.

Mapping:

- `index.md` — README intro + storage-options mermaid diagram
- `why.md` — SPEC §1 and §2
- `concepts/sessions.md` — SPEC §4.1
- `concepts/adapters.md` — SPEC §4.3 and §7
- `concepts/overlay-reads.md` — SPEC §4.4
- `concepts/promotion.md` — SPEC §4.5 + promotion mermaid diagram from README
- `concepts/eviction.md` — SPEC §4.6
- `api/gittrix.md` — SPEC §5.1
- `api/sessions.md` — SPEC §5.2
- `api/errors.md` — SPEC §5.4
- `api/events.md` — SPEC §5.3
- `cli.md` — SPEC §6
- `adapters/overview.md` — SPEC §7
- `adapters/local.md` — write fresh; documents `LocalDurableAdapter` and `LocalEphemeralAdapter` (v0.2). If v0.2 not shipped, document `LocalFsAdapter` and TODO
- `adapters/cloudflare-artifacts.md` — placeholder: "coming in v0.2"
- `guides/getting-started.md` — README quickstart, expanded with install, first session, first promote
- `guides/glib-integration.md` — short page, points to glib-code repo, brief library-usage snippet
- `guides/building-an-adapter.md` — write fresh; covers interface contracts, capabilities declaration, testing patterns

### 4. Mermaid

`astro-mermaid` is wired in step 2. Confirm storage-options diagram (in `index.md`) and promotion diagram (in `concepts/promotion.md`) render. Default mermaid theme should pair with starlight-theme-black; if it clashes, set the mermaid theme to `dark` in the integration's options.

### 5. Search

Pagefind is built into Starlight. No setup needed.

### 6. Build

```bash
bun run build
```

Output goes to `dist/`. Confirm no errors.

### 7. Deploy

Push the repo to GitHub as `cloudboy-jh/gittrix-docs`.

Connect to Cloudflare Pages:
- Build command: `bun run build`
- Output directory: `dist`
- Branch: main

Add `gittrix.dev` as a custom domain in the Pages dashboard.

## Acceptance

- `bun run dev` runs locally on `:4321`
- All sidebar entries render without 404
- `starlight-theme-black` is visibly active
- Mermaid diagrams render in `index.md` and `concepts/promotion.md`
- Code blocks have syntax highlighting (TypeScript, bash, mermaid)
- Search finds content across pages
- `bun run build` succeeds
- Deployed to Cloudflare Pages at gittrix.dev

## Constraints

- Do not pull in additional JS frameworks
- Do not add analytics or tracking
- Do not build a custom theme — use `starlight-theme-black` with no overrides unless required
- If theme requires config not specified here, adapt and report what was added
- Stop after acceptance criteria pass. Report any content that needed reframing beyond frontmatter additions.