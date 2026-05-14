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
        { label: 'Quickstart', link: '/quickstart/' },
        {
          label: 'Concepts',
          items: [
            { label: 'Sessions', link: '/concepts/sessions/' },
            { label: 'Promotion', link: '/concepts/promotion/' },
            { label: 'Adapters', link: '/concepts/adapters/' },
          ],
        },
        {
          label: 'Adapters',
          items: [
            { label: 'Overview', link: '/adapters/overview/' },
            { label: 'Local', link: '/adapters/local/' },
            { label: 'GitHub', link: '/adapters/github/' },
            { label: 'Cloudflare Artifacts', link: '/adapters/cloudflare-artifacts/' },
            { label: 'Code Storage', link: '/adapters/codestorage/' },
          ],
        },
        { label: 'CLI', link: '/cli/' },
        { label: 'Core API Reference', link: '/reference/core-api/' },
        { label: 'Development', link: '/development/' },
        {
          label: 'Legacy reference',
          items: [
            { label: 'GitTrix API', link: '/api/gittrix/' },
            { label: 'Sessions API', link: '/api/sessions/' },
            { label: 'Events', link: '/api/events/' },
            { label: 'Errors', link: '/api/errors/' },
          ],
        },
      ],
    }),
  ],
})
