export interface GitHubRepository {
  full_name: string;
  default_branch: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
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

function getHeaders(includeToken = true): HeadersInit {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  const token = includeToken ? process.env.GITHUB_TOKEN : undefined;
  if (token) headers.Authorization = `Bearer ${token}`;

  return headers;
}

async function requestJson<T>(url: string): Promise<T | null> {
  try {
    let response = await fetch(url, {
      headers: getHeaders(),
      signal: AbortSignal.timeout(15_000),
    });

    // The Actions token is scoped to this website repository. If it cannot
    // read another public repository, retry anonymously as GitHub permits.
    if (!response.ok && process.env.GITHUB_TOKEN) {
      response = await fetch(url, {
        headers: getHeaders(false),
        signal: AbortSignal.timeout(15_000),
      });
    }

    if (!response.ok) {
      console.warn(`GitHub API request failed (${response.status}): ${url}`);
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    console.warn(`GitHub API request could not be completed: ${url}`, error);
    return null;
  }
}

export function githubJson<T>(url: string): Promise<T | null> {
  const cached = responseCache.get(url);
  if (cached) return cached as Promise<T | null>;

  const request = requestJson<T>(url);
  responseCache.set(url, request);
  return request;
}
