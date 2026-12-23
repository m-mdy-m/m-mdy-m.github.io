export interface ProjectMetadata {
  slug: string;
  name: string;
  description: string;
  tags: string[];
  status: string;
  role: string;
}

/**
 * Curated metadata for featured repositories. GitHub remains the source of
 * truth during normal builds; this list is also the small, explicit fallback
 * used when the GitHub API is temporarily unavailable.
 */
export const projectMetadata: Record<string, ProjectMetadata> = {
  'glandjs/gland': {
    slug: 'glandjs',
    name: 'GlandJS',
    description:
      'An event-driven Node.js framework for modular server-side applications. Its message-oriented architecture keeps feature modules independent from the transport and implementation behind them.',
    tags: ['Node.js', 'Event-driven', 'Framework'],
    status: 'Active development',
    role: 'Creator / maintainer',
  },
  'cdin-editor/cdin': {
    slug: 'cdin',
    name: 'CDIN',
    description:
      'A modular cross-platform editor ecosystem built from independently maintained components. Work spans editor architecture and its surrounding runtime and tooling.',
    tags: ['Editor', 'Cross-platform', 'Modular'],
    status: 'Active development',
    role: 'Contributor',
  },
  'm-mdy-m/idios': {
    slug: 'idios',
    name: 'IDIOS',
    description:
      'A local-first personal workspace for learning, planning, repositories, notes, reading, and development, with CLI and installable web interfaces.',
    tags: ['Local-first', 'Workspace', 'SQLite'],
    status: 'In development',
    role: 'Creator',
  },
  'm-mdy-m/log.c': {
    slug: 'log-c',
    name: 'log.c',
    description:
      'A C11 logging library with explicit logger instances, structured records, configurable output sinks, and a versioned C ABI.',
    tags: ['Library', 'C ABI', 'Systems'],
    status: 'Maintained',
    role: 'Creator',
  },
  'm-mdy-m/pipeline': {
    slug: 'pipeline',
    name: 'Pipeline',
    description:
      'A compact task runner and reusable CI workflow toolkit. The same task graph can run locally or through GitHub Actions and GitLab CI.',
    tags: ['CI/CD', 'Automation', 'Build'],
    status: 'Maintained',
    role: 'Creator',
  },
  'm-mdy-m/gix': {
    slug: 'gix',
    name: 'GIX',
    description:
      'A small cross-platform command-line tool that makes a Git branching workflow repeatable and safer by default.',
    tags: ['Git', 'CLI', 'Developer tools'],
    status: 'Maintained',
    role: 'Creator',
  },
  'm-mdy-m/psx': {
    slug: 'psx',
    name: 'PSX',
    description:
      'A command-line tool for inspecting project structures and working with project layouts.',
    tags: ['CLI', 'Tooling'],
    status: 'Maintained',
    role: 'Creator',
  },
  'm-mdy-m/agas': {
    slug: 'agas',
    name: 'Agas',
    description:
      'An HTTP client for making and inspecting requests directly from the terminal.',
    tags: ['HTTP', 'CLI', 'Networking'],
    status: 'Experimental',
    role: 'Creator',
  },
  'm-mdy-m/ftx.vim': {
    slug: 'ftx-vim',
    name: 'FTX.vim',
    description:
      'A lightweight file-tree explorer for Vim and Neovim workflows.',
    tags: ['Vim', 'Editor tooling'],
    status: 'Maintained',
    role: 'Creator',
  },
  'm-mdy-m/Talken': {
    slug: 'talken',
    name: 'Talken',
    description:
      'A minimal phone and operating-system concept, beginning with a software simulator and a deliberately constrained interface.',
    tags: ['Embedded', 'Simulation', 'Product design'],
    status: 'Exploration',
    role: 'Creator',
  },
  'm-mdy-m/shelf': {
    slug: 'shelf',
    name: 'Shelf',
    description:
      'A local-first reading environment for PDF documents and study notes.',
    tags: ['PDF', 'Reading', 'Local-first'],
    status: 'In development',
    role: 'Creator',
  },
  'medishen/qiks': {
    slug: 'qiks',
    name: 'QIKS',
    description:
      'A compact cache library in the TypeScript and JavaScript package ecosystem.',
    tags: ['Caching', 'npm', 'Library'],
    status: 'Maintained',
    role: 'Organization repository',
  },
  'papyrxis/Arliz': {
    slug: 'arliz',
    name: 'ARLIZ',
    description: 'A book about arrays.',
    tags: ['Book', 'Arrays', 'Computer science'],
    status: 'In development',
    role: 'Author',
  },
  'papyrxis/papers': {
    slug: 'papyrxis-papers',
    name: 'Papyrxis Papers',
    description: 'A structured LaTeX repository for writing, building, and releasing research papers.',
    tags: ['LaTeX', 'Research', 'Publishing'],
    status: 'Maintained',
    role: 'Maintainer',
  },
  'papyrxis/mathesis': {
    slug: 'mathesis',
    name: 'MATHESIS',
    description: 'An open and ongoing exploration of mathematics.',
    tags: ['Mathematics', 'Book', 'Research'],
    status: 'In development',
    role: 'Author',
  },
  'papyrxis/workspace': {
    slug: 'papyrxis-workspace',
    name: 'Papyrxis Workspace',
    description: 'A tool for managing LaTeX document projects with the Papyrxis workspace system.',
    tags: ['LaTeX', 'Tooling', 'Python'],
    status: 'Maintained',
    role: 'Maintainer',
  },
};
