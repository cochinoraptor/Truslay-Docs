import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      collapsed: false,
      items: [
        'introduction/what-is-truslay',
        'introduction/quick-start',
      ],
    },
    {
      type: 'category',
      label: 'Architecture',
      collapsed: false,
      items: [
        'architecture/the-8-layers',
        'architecture/sdk-vs-firewall',
      ],
    },
    {
      type: 'category',
      label: 'Integrations',
      collapsed: false,
      items: [
        'integrations/n8n',
        'integrations/make',
        'integrations/pipedream',
        'integrations/openmaic',
      ],
    },
    {
      type: 'category',
      label: 'API Reference',
      collapsed: false,
      items: [
        'api-reference/sdk-methods',
        'api-reference/verdicts',
      ],
    },
    {
      type: 'category',
      label: 'Security',
      collapsed: false,
      items: [
        'security/hackenproof-audit',
        'security/on-premise-deployment',
      ],
    },
  ],
};

export default sidebars;
