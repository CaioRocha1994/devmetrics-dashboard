import type {
  RepositoryFilters,
  RepositorySort,
} from "../types/dashboard"

import type { GitHubRepository } from "../types/github"

function sortRepositories(
  repositories: GitHubRepository[],
  sort: RepositorySort,
): GitHubRepository[] {
  return [...repositories].sort(
    (
      firstRepository,
      secondRepository,
    ) => {
      switch (sort) {
        case "stars":
          return (
            secondRepository.stargazers_count -
            firstRepository.stargazers_count
          )

        case "forks":
          return (
            secondRepository.forks_count -
            firstRepository.forks_count
          )

        case "issues":
          return (
            secondRepository.open_issues_count -
            firstRepository.open_issues_count
          )

        case "updated":
          return (
            new Date(
              secondRepository.updated_at,
            ).getTime() -
            new Date(
              firstRepository.updated_at,
            ).getTime()
          )

        case "name":
          return firstRepository.name.localeCompare(
            secondRepository.name,
            "pt-BR",
          )

        default:
          return 0
      }
    },
  )
}

export function applyRepositoryFilters(
  repositories: GitHubRepository[],
  filters: RepositoryFilters,
): GitHubRepository[] {
  const normalizedSearch =
    filters.search.trim().toLowerCase()

  const filteredRepositories =
    repositories.filter((repository) => {
      const matchesSearch =
        !normalizedSearch ||
        repository.name
          .toLowerCase()
          .includes(normalizedSearch) ||
        repository.description
          ?.toLowerCase()
          .includes(normalizedSearch) ||
        repository.topics.some((topic) =>
          topic
            .toLowerCase()
            .includes(normalizedSearch),
        )

      const matchesLanguage =
        filters.language === "all" ||
        repository.language ===
          filters.language

      const matchesType =
        filters.type === "all" ||
        (filters.type === "own" &&
          !repository.fork) ||
        (filters.type === "forks" &&
          repository.fork) ||
        (filters.type === "archived" &&
          repository.archived)

      return (
        matchesSearch &&
        matchesLanguage &&
        matchesType
      )
    })

  return sortRepositories(
    filteredRepositories,
    filters.sort,
  )
}