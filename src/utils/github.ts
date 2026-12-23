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
  stargazers_count: number;
  forks_count: number;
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

export function githubJson<T>(url: string): Promise<T | null> {
  const cached = responseCache.get(url);
  if (cached) return cached as Promise<T | null>;

  const request = (async (): Promise<T | null> => {
    try {
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      };
      const token = process.env.GITHUB_TOKEN;
      if (token) headers.Authorization = 'Bearer ' + token;

      const response = await fetch(url, {
        headers,
        signal: AbortSignal.timeout(20_000),
      });

      if (!response.ok) {
        const rateLimit = response.headers.get('x-ratelimit-remaining');
        console.warn(
          'GitHub API request failed (' + response.status + ', remaining: ' +
          (rateLimit ?? 'unknown') + '): ' + url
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
  stars: number;
  forks: number;
  tags: string[];
  status: string;
  role: string;
  archived: boolean;
  updatedAt: string;
  defaultBranch: string;
  repository: GitHubRepository;
}

export interface PortfolioGroup {
  id: string;
  name: string;
  account: string;
  kind: 'personal' | 'organization';
  url: string;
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
  usedSlugs: Set<string>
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
    repository,
  };
}

async function fetchAccountRepositories(
  account: string,
  kind: PortfolioGroup['kind']
): Promise<GitHubRepository[]> {
  const url =
    kind === 'personal'
      ? 'https://api.github.com/users/' +
        account +
        '/repos?type=owner&per_page=100&sort=updated'
      : 'https://api.github.com/orgs/' +
        account +
        '/repos?type=public&per_page=100&sort=updated';

  const repositories = await githubJson<GitHubRepository[]>(url);
  if (!repositories) {
    throw new Error(
      'Could not load public repositories for ' +
        account +
        '. Check the GitHub API token and rate limit.'
    );
  }

  return repositories.filter(isPublicNonFork).sort(byRecentlyUpdated);
}

/** Load all public, non-fork repositories before Astro generates static pages. */
export async function getPortfolioGroups(): Promise<PortfolioGroup[]> {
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

  const [personalRepositories, ...organizationRepositories] =
    await Promise.all(
      sources.map((source) =>
        fetchAccountRepositories(source.account, source.kind)
      )
    );

  const usedSlugs = new Set<string>();
  const groups = sources.map((source, index) => {
    const repositories =
      index === 0
        ? personalRepositories
        : organizationRepositories[index - 1];

    return {
      id: source.account,
      name: source.name,
      account: source.account,
      kind: source.kind,
      url: 'https://github.com/' + source.account,
      repositories: repositories.map((repository) =>
        toProject(repository, source.kind, usedSlugs)
      ),
    };
  });

  return groups.filter((group) => group.repositories.length > 0);
}
