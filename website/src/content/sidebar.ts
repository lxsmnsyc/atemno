export interface SidebarSection {
  title: string;
  /** Doc slugs, which are file names in `src/content/docs` without `.md`. */
  pages: string[];
}

/** The docs in sidebar order. Every doc must be listed here. */
export const SIDEBAR: SidebarSection[] = [
  {
    title: 'Getting started',
    pages: ['introduction', 'quick-start', 'mental-model'],
  },
  {
    title: 'Sources',
    pages: [
      'atoms',
      'lazy-atoms',
      'computeds',
      'proxy-atoms',
      'resources',
      'async-helpers',
      'producers',
    ],
  },
  {
    title: 'Domains',
    pages: ['domains', 'observing', 'actions', 'keyed-state', 'node-lifetime'],
  },
  {
    title: 'Reactivity',
    pages: ['propagation', 'dynamic-dependencies', 'errors'],
  },
  {
    title: 'React',
    pages: ['react', 'react-hooks', 'react-devtools'],
  },
  {
    title: 'Guides',
    pages: ['server-rendering', 'testing', 'other-frameworks'],
  },
  {
    title: 'Reference',
    pages: ['api', 'typescript', 'glossary'],
  },
  {
    title: 'Help',
    pages: ['troubleshooting', 'upgrade-0-2', 'comparison'],
  },
];
