import type {
  DashboardMetrics,
  GitHubRepository,
  LanguageMetric,
  RepositoryTypeMetric,
  YearMetric,
} from "../types/github"

export function calculateDashboardMetrics(
  repositories: GitHubRepository[],
): DashboardMetrics {
  const totalStars = repositories.reduce(
    (total, repository) =>
      total + repository.stargazers_count,
    0,
  )

  const totalForks = repositories.reduce(
    (total, repository) =>
      total + repository.forks_count,
    0,
  )

  const totalOpenIssues = repositories.reduce(
    (total, repository) =>
      total + repository.open_issues_count,
    0,
  )

  const ownRepositories = repositories.filter(
    (repository) => !repository.fork,
  ).length

  const forkedRepositories = repositories.filter(
    (repository) => repository.fork,
  ).length

  const archivedRepositories = repositories.filter(
    (repository) => repository.archived,
  ).length

  const languageCounter =
    repositories.reduce<Record<string, number>>(
      (counter, repository) => {
        if (repository.language) {
          counter[repository.language] =
            (counter[repository.language] ?? 0) + 1
        }

        return counter
      },
      {},
    )

  const repositoriesWithLanguage = Object.values(
    languageCounter,
  ).reduce(
    (total, quantity) => total + quantity,
    0,
  )

  const languages: LanguageMetric[] = Object.entries(
    languageCounter,
  )
    .map(([name, value]) => ({
      name,
      value,
      percentage:
        repositoriesWithLanguage > 0
          ? Number(
              (
                (value / repositoriesWithLanguage) *
                100
              ).toFixed(1),
            )
          : 0,
    }))
    .sort(
      (firstLanguage, secondLanguage) =>
        secondLanguage.value - firstLanguage.value,
    )
    .slice(0, 8)

  const yearCounter =
    repositories.reduce<Record<string, number>>(
      (counter, repository) => {
        const year = new Date(
          repository.created_at,
        )
          .getFullYear()
          .toString()

        counter[year] = (counter[year] ?? 0) + 1

        return counter
      },
      {},
    )

  const repositoriesByYear: YearMetric[] =
    Object.entries(yearCounter)
      .map(([year, repositoryCount]) => ({
        year,
        repositories: repositoryCount,
      }))
      .sort(
        (firstYear, secondYear) =>
          Number(firstYear.year) -
          Number(secondYear.year),
      )

  const repositoryTypes: RepositoryTypeMetric[] = [
    {
      name: "Próprios",
      value: ownRepositories,
    },
    {
      name: "Forks",
      value: forkedRepositories,
    },
  ]

  return {
    totalStars,
    totalForks,
    totalOpenIssues,
    mainLanguage:
      languages[0]?.name ?? "Não informado",
    ownRepositories,
    forkedRepositories,
    archivedRepositories,
    languages,
    repositoriesByYear,
    repositoryTypes,
  }
}