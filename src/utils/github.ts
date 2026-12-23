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
