import type {
  GitHubRepository,
  GitHubUser,
} from "../types/github"

const API_BASE_URL = "https://api.github.com"

export class GitHubApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)

    this.name = "GitHubApiError"
    this.status = status
  }
}

function buildHeaders(): HeadersInit {
  const token = import.meta.env.VITE_GITHUB_TOKEN?.trim()

  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {}),
  }
}

async function apiRequest<T>(endpoint: string): Promise<T> {
  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: buildHeaders(),
    })
  } catch {
    throw new GitHubApiError(
      "Não foi possível conectar à API do GitHub. Verifique sua conexão.",
      0,
    )
  }

  if (!response.ok) {
    const remainingRequests =
      response.headers.get("x-ratelimit-remaining")

    if (response.status === 404) {
      throw new GitHubApiError(
        "Usuário não encontrado. Verifique o nome informado.",
        404,
      )
    }

    if (
      response.status === 403 ||
      response.status === 429 ||
      remainingRequests === "0"
    ) {
      throw new GitHubApiError(
        "O limite de consultas da API foi atingido. Aguarde alguns minutos.",
        response.status,
      )
    }

    throw new GitHubApiError(
      "O GitHub não conseguiu concluir a solicitação.",
      response.status,
    )
  }

  return response.json() as Promise<T>
}

export async function getGitHubUser(
  username: string,
): Promise<GitHubUser> {
  return apiRequest<GitHubUser>(
    `/users/${encodeURIComponent(username)}`,
  )
}

export async function getAllPublicRepositories(
  username: string,
): Promise<GitHubRepository[]> {
  const repositories: GitHubRepository[] = []

  const repositoriesPerPage = 100
  const maximumPages = 10

  for (
    let page = 1;
    page <= maximumPages;
    page += 1
  ) {
    const pageRepositories =
      await apiRequest<GitHubRepository[]>(
        `/users/${encodeURIComponent(
          username,
        )}/repos?type=public&sort=updated&direction=desc&per_page=${repositoriesPerPage}&page=${page}`,
      )

    repositories.push(...pageRepositories)

    if (pageRepositories.length < repositoriesPerPage) {
      break
    }
  }

  return repositories
}

export async function getDeveloperData(
  username: string,
) {
  const normalizedUsername = username.trim()

  if (!normalizedUsername) {
    throw new GitHubApiError(
      "Informe um usuário do GitHub.",
      400,
    )
  }

  const user = await getGitHubUser(normalizedUsername)

  const repositories =
    await getAllPublicRepositories(normalizedUsername)

  return {
    user,
    repositories,
  }
}