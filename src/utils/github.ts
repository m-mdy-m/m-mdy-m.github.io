import { projectMetadata } from '../data/projects';

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  owner: { login: string };
  html_url: string;
  description: string | null;
  private: boolean;
  fork: boolean;
  archived: boolean;
  visibility: 'public' | 'private' | string;
  default_branch: string;
  stargazers_count: number | null;
  forks_count: number | null;
  language: string | null;
  updated_at: string;
}

export interface GitHubIssue {
  number: number;
  title: string;
  html_url: string;
  pull_request?: { url: string };
}

export interface GitHubBranch {
  name: string;
}

export type GitHubLanguages = Record<string, number>;

const responseCache = new Map<string, Promise<unknown>>();
let portfolioGroupsPromise: Promise<PortfolioGroup[]> | undefined;

export function githubJson<T>(url: string): Promise<T | null> {
  const cached = responseCache.get(url);
  if (cached) return cached as Promise<T | null>;

  const request = (async (): Promise<T | null> => {
    try {
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'm-mdy-m.github.io build',
        'X-GitHub-Api-Version': '2022-11-28',
      };
      const token = process.env.GITHUB_TOKEN;
      if (token) headers.Authorization = 'Bearer ' + token;

      const response = await fetch(url, {
        headers,
        signal: AbortSignal.timeout(20_000),
      });

      if (!response.ok) {
        const remaining = response.headers.get('x-ratelimit-remaining') ?? 'unknown';
        const limit = response.headers.get('x-ratelimit-limit') ?? 'unknown';
        const reset = response.headers.get('x-ratelimit-reset') ?? 'unknown';
        console.warn(
          'GitHub API request failed (' + response.status +
          ', remaining: ' + remaining + '/' + limit +
          ', token: ' + Boolean(token) +
          ', reset: ' + reset + '): ' + url
        );
        return null;
      }

      return (await response.json()) as T;
    } catch (error) {
      console.warn('GitHub API request could not be completed: ' + url, error);
      return null;
    }
  })();

  responseCache.set(url, request);
  return request;
}

export interface PortfolioProject {
  slug: string;
  name: string;
  owner: string;
  repo: string;
  fullName: string;
  description: string;
  htmlUrl: string;
  language: string | null;
  stars: number | null;
  forks: number | null;
  tags: string[];
  status: string;
  role: string;
  archived: boolean;
  updatedAt: string;
  defaultBranch: string;
  apiAvailable: boolean;
  repository: GitHubRepository;
}

export interface PortfolioGroup {
  id: string;
  name: string;
  account: string;
  kind: 'personal' | 'organization';
  url: string;
  apiAvailable: boolean;
  repositories: PortfolioProject[];
}

const PERSONAL_ACCOUNT = 'm-mdy-m';
const ORGANIZATIONS = ['cdin-editor', 'glandjs', 'medishen', 'papyrxis'] as const;

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const isPublicNonFork = (repository: GitHubRepository) =>
  (repository.visibility === 'public' || repository.private === false) &&
  repository.private !== true &&
  repository.fork !== true;

const byRecentlyUpdated = (a: GitHubRepository, b: GitHubRepository) =>
  Date.parse(b.updated_at) - Date.parse(a.updated_at) ||
  a.name.localeCompare(b.name);

function toProject(
  repository: GitHubRepository,
  kind: PortfolioGroup['kind'],
  usedSlugs: Set<string>,
  apiAvailable: boolean
): PortfolioProject {
  const metadata = projectMetadata[repository.full_name];
  const baseSlug =
    metadata?.slug ??
    (kind === 'personal'
      ? slugify(repository.name)
      : slugify(repository.owner.login + '-' + repository.name));

  let slug = baseSlug || slugify(repository.full_name);
  if (usedSlugs.has(slug)) {
    slug = slugify(repository.owner.login + '-' + repository.name);
  }
  let suffix = 2;
  const uniqueSlug = slug;
  while (usedSlugs.has(slug)) {
    slug = uniqueSlug + '-' + suffix;
    suffix += 1;
  }
  usedSlugs.add(slug);

  return {
    slug,
    name: metadata?.name ?? repository.name,
    owner: repository.owner.login,
    repo: repository.name,
    fullName: repository.full_name,
    description:
      metadata?.description ??
      repository.description ??
      'A public repository on GitHub.',
    htmlUrl: repository.html_url,
    language: repository.language,
    stars: repository.stargazers_count,
    forks: repository.forks_count,
    tags: metadata?.tags ?? [],
    status: repository.archived
      ? 'Archived'
      : metadata?.status ?? 'Public repository',
    role:
      metadata?.role ??
      (kind === 'personal' ? 'Personal repository' : 'Organization repository'),
    archived: repository.archived,
    updatedAt: repository.updated_at,
    defaultBranch: repository.default_branch,
    apiAvailable,
    repository,
  };
}

async function fetchAccountRepositories(
  account: string,
  kind: PortfolioGroup['kind']
): Promise<GitHubRepository[] | null> {
  const url =
    kind === 'personal'
      ? 'https://api.github.com/users/' +
        account +
        '/repos?type=owner&per_page=100&sort=updated'
      : 'https://api.github.com/orgs/' +
        account +
        '/repos?type=public&per_page=100&sort=updated';

  const repositories = await githubJson<GitHubRepository[]>(url);
  if (!repositories) return null;

  return repositories.filter(isPublicNonFork).sort(byRecentlyUpdated);
}

/**
 * Use the curated repository list only when GitHub is unavailable. The
 * fallback intentionally has no fabricated stars, forks, languages or dates.
 */
function getFallbackRepositories(account: string): GitHubRepository[] {
  return Object.entries(projectMetadata)
    .filter(([fullName]) => fullName.startsWith(account + '/'))
    .map(([fullName, metadata]) => {
      const [, name] = fullName.split('/');
      return {
        id: 0,
        name,
        full_name: fullName,
        owner: { login: account },
        html_url: 'https://github.com/' + fullName,
        description: metadata.description,
        private: false,
        fork: false,
        archived: metadata.status === 'Archived',
        visibility: 'public',
        default_branch: 'main',
        stargazers_count: null,
        forks_count: null,
        language: null,
        updated_at: '',
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

async function loadPortfolioGroups(): Promise<PortfolioGroup[]> {
  const sources: Array<{
    account: string;
    kind: PortfolioGroup['kind'];
    name: string;
  }> = [
    { account: PERSONAL_ACCOUNT, kind: 'personal', name: 'Personal' },
    ...ORGANIZATIONS.map((account) => ({
      account,
      kind: 'organization' as const,
      name: account,
    })),
  ];

  const liveRepositories = await Promise.all(
    sources.map((source) =>
      fetchAccountRepositories(source.account, source.kind)
    )
  );

  const usedSlugs = new Set<string>();
  const groups = sources.map((source, index) => {
    const apiAvailable = liveRepositories[index] !== null;
    const repositories =
      liveRepositories[index] ?? getFallbackRepositories(source.account);

    if (!apiAvailable) {
      console.warn(
        'Using curated GitHub repository fallback for ' + source.account +
        '; live repository data is temporarily unavailable.'
      );
    }

    return {
      id: source.account,
      name: source.name,
      account: source.account,
      kind: source.kind,
      url: 'https://github.com/' + source.account,
      apiAvailable,
      repositories: repositories.map((repository) =>
        toProject(repository, source.kind, usedSlugs, apiAvailable)
      ),
    };
  });

  return groups.filter((group) => group.repositories.length > 0);
}

/**
 * Fetch repository indexes once per static build. Detail pages reuse this
 * promise rather than issuing another account-level request.
 */
export function getPortfolioGroups(): Promise<PortfolioGroup[]> {
  portfolioGroupsPromise ??= loadPortfolioGroups();
  return portfolioGroupsPromise;
}

