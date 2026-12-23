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

export interface GitHubPullRequest {
  number: number;
  title: string;
  html_url: string;
}

export interface GitHubBranch {
  name: string;
}

export type GitHubLanguages = Record<string, number>;

function getHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  return headers;
}

export async function githubJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: getHeaders(),
      signal: AbortSignal.timeout(15_000),
    });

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
