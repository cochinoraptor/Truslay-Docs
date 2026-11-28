import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Truslay Docs | Sovereign Trust Layer for AI Agents',
  tagline:
    'Deterministic, fail-closed security for autonomous AI agents.',

  // ?v=2 busts the 30-day cached copy of the old shield favicon.
  favicon: 'img/favicon.svg?v=2',

  // Production origin. The site is served from the root by Nginx (Dokploy).
  url: 'https://docs.truslay.com',
  baseUrl: '/',

  organizationName: 'cochinoraptor',
  projectName: 'Truslay-Docs',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr'],
    localeConfigs: {
      en: {label: 'English', direction: 'ltr'},
      es: {label: 'Español', direction: 'ltr'},
      fr: {label: 'Français', direction: 'ltr'},
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          editUrl:
            'https://github.com/cochinoraptor/Truslay-Docs/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        // The sitemap is configured explicitly as a plugin below.
        sitemap: false,
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-sitemap',
      {
        filename: 'sitemap.xml',
        changefreq: 'weekly',
        priority: 0.7,
        // No git dependency: the Docker build context has no .git.
        lastmod: null,
        ignorePatterns: ['/tags/**'],
      },
    ],
  ],

  themeConfig: {
    metadata: [
      {
        name: 'description',
        content:
          'Truslay is a local-first, 8-layer deterministic security pipeline for autonomous AI agents: intent interception, policy-graph evaluation, fail-closed tool blocking, cryptographic sealing and immutable audit.',
      },
      {
        name: 'keywords',
        content:
          'Truslay, AI agent security, deterministic guardrails, fail-closed, sovereign AI, on-premise AI security, agent firewall, AI audit trail, SDK',
      },
      {property: 'og:type', content: 'website'},
      {property: 'og:site_name', content: 'Truslay Docs'},
      {name: 'twitter:card', content: 'summary'},
    ],
    colorMode: {
      // The Landing is dark-only (html { color-scheme: dark }), so the docs are too.
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Truslay Docs',
      logo: {
        alt: 'Truslay',
        // ?v=2 busts the cached copy of the old shield mark in the navbar.
        src: 'img/logo.svg?v=2',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          to: '/docs/introduction/quick-start',
          position: 'left',
          label: 'Quick start',
        },
        // Sibling Truslay sites: always a new tab, never a dead end.
        {
          href: 'https://blog.truslay.com',
          label: 'Blog',
          position: 'right',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        {
          href: 'https://truslay.com',
          label: 'truslay.com',
          position: 'right',
          // Hidden on narrow desktop widths: it is also in the footer.
          className: 'navbar-site-link',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        {
          href: 'https://academy.truslay.com',
          label: 'Academy',
          position: 'right',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        {
          href: 'https://github.com/cochinoraptor/Truslay-SDK',
          label: 'SDK',
          position: 'right',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        {
          href: 'https://github.com/cochinoraptor/Truslay-Docs',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'Truslay Docs on GitHub',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        // EN / ES / FR — segmented control, same as the Landing's LangSwitch.
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Product',
          items: [
            {
              label: 'truslay.com',
              href: 'https://truslay.com',
              target: '_blank',
              rel: 'noopener noreferrer',
            },
            {
              label: 'Pricing',
              href: 'https://truslay.com/pricing',
              target: '_blank',
              rel: 'noopener noreferrer',
            },
            {
              label: 'Academy',
              href: 'https://academy.truslay.com',
              target: '_blank',
              rel: 'noopener noreferrer',
            },
            {
              label: 'Blog',
              href: 'https://blog.truslay.com',
              target: '_blank',
              rel: 'noopener noreferrer',
            },
          ],
        },
        {
          title: 'Developers',
          items: [
            {
              label: 'Quick start',
              to: '/docs/introduction/quick-start',
            },
            {
              label: 'SDK methods',
              to: '/docs/api-reference/sdk-methods',
            },
            {
              label: 'Verdicts',
              to: '/docs/api-reference/verdicts',
            },
            {
              label: 'SDK repository',
              href: 'https://github.com/cochinoraptor/Truslay-SDK',
              target: '_blank',
              rel: 'noopener noreferrer',
            },
          ],
        },
        {
          title: 'Trust',
          items: [
            {
              label: 'Security audit',
              to: '/docs/security/hackenproof-audit',
            },
            {
              label: 'On-premise deployment',
              to: '/docs/security/on-premise-deployment',
            },
            {
              label: 'Architecture',
              to: '/docs/architecture/the-8-layers',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Truslay. Not affiliated with Trustly or TrustLayer.`,
    },
    prism: {
      theme: prismThemes.dracula,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'diff'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } satisfies Preset.ThemeConfig,

  // Structured data for search engines and answer engines (GEO).
  headTags: [
    // Icons: SVG mark (favicon above) with a PNG fallback plus the iOS home-screen icon.
    {
      tagName: 'link',
      attributes: {rel: 'icon', type: 'image/png', sizes: '32x32', href: '/img/favicon.png'},
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/img/apple-touch-icon.png',
      },
    },
    // Same font source and stack as the Landing's index.html.
    {
      tagName: 'link',
      attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'},
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&display=swap',
      },
    },
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Truslay',
        applicationCategory: 'SecurityApplication',
        operatingSystem: 'Any',
        url: 'https://truslay.com',
        // Versioned to match the navbar mark, so crawlers get the current logo.
        image: 'https://docs.truslay.com/img/logo.svg?v=2',
        sameAs: [
          'https://github.com/cochinoraptor/Truslay-SDK',
          'https://academy.truslay.com',
        ],
        description:
          'Local-first, 8-layer deterministic security pipeline for autonomous AI agents. Decisions are fail-closed, signed, and anchored for immutable audit.',
      }),
    },
  ],
};

export default config;
