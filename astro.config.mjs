import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import starlightThemeBlack from 'starlight-theme-black'
import astroMermaid from 'astro-mermaid'

export default defineConfig({
  site: 'https://gittrix.dev',
  integrations: [
    astroMermaid({
      theme: 'dark',
    }),
    starlight({
      title: 'GitTrix',
      logo: {
        light: './gittrix-docs-logo.png',
        dark: './gittrix-docs-logo-black.png',
        alt: 'GitTrix',
        replacesTitle: true,
      },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/cloudboy-jh/gittrix' }],
      customCss: ['./src/styles/custom.css'],
      plugins: [
        starlightThemeBlack({
          footerText: '',
        }),
      ],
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
            { label: 'Roadmap', link: '/adapters/roadmap/' },
            { label: 'Local', link: '/adapters/local/' },
            { label: 'GitHub', link: '/adapters/github/' },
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
