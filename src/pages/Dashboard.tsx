import {
  useMemo,
  useState,
} from "react"

import { ChartCard } from "../components/ChartCard/ChartCard"

import { LanguagesChart } from "../components/Charts/LanguagesChart"

import { RepositoryTimelineChart } from "../components/Charts/RepositoryTimelineChart"

import { RepositoryTypesChart } from "../components/Charts/RepositoryTypesChart"

import { TopRepositoriesChart } from "../components/Charts/TopRepositoriesChart"

import { KpiGrid } from "../components/KpiGrid/KpiGrid"

import { RepositoryFilters } from "../components/RepositoryFilters/RepositoryFilters"

import { RepositoryList } from "../components/RepositoryList/RepositoryList"

import { SearchBar } from "../components/SearchBar/SearchBar"

import { SearchHistory } from "../components/SearchHistory/SearchHistory"

import { DashboardSkeleton } from "../components/Skeleton/DashboardSkeleton"

import { EmptyState } from "../components/States/EmptyState"

import { ErrorState } from "../components/States/ErrorState"

import { InitialState } from "../components/States/InitialState"

import { UserProfile } from "../components/UserProfile/UserProfile"

import { useGitHubDashboard } from "../hooks/useGitHubDashboard"

import { useSearchHistory } from "../hooks/useSearchHistory"

import type { RepositoryFilters as RepositoryFiltersType } from "../types/dashboard"

import { applyRepositoryFilters } from "../utils/repositoryFilters"

import styles from "./Dashboard.module.css"

const initialFilters: RepositoryFiltersType = {
  search: "",
  language: "all",
  type: "all",
  sort: "stars",
}

export function Dashboard() {
  const {
    user,
    repositories,
    metrics,
    isLoading,
    error,
    hasSearched,
    searchDeveloper,
  } = useGitHubDashboard()

  const {
    history,
    addHistoryItem,
    clearHistory,
  } = useSearchHistory()

  const [lastUsername, setLastUsername] =
    useState("")

  const [filters, setFilters] =
    useState<RepositoryFiltersType>(
      initialFilters,
    )

  const availableLanguages =
    useMemo(() => {
      return Array.from(
        new Set(
          repositories
            .map(
              (repository) =>
                repository.language,
            )
            .filter(
              (
                language,
              ): language is string =>
                Boolean(language),
            ),
        ),
      ).sort(
        (
          firstLanguage,
          secondLanguage,
        ) =>
          firstLanguage.localeCompare(
            secondLanguage,
            "pt-BR",
          ),
      )
    }, [repositories])

  const filteredRepositories =
    useMemo(() => {
      return applyRepositoryFilters(
        repositories,
        filters,
      )
    }, [repositories, filters])

  async function handleSearch(
    username: string,
  ) {
    setLastUsername(username)

    setFilters(initialFilters)

    addHistoryItem(username)

    await searchDeveloper(username)
  }

  function handleRetry() {
    if (lastUsername) {
      void searchDeveloper(lastUsername)
    }
  }

  const hasRepositories =
    repositories.length > 0

  return (
    <main className={styles.dashboard}>
      <section className={styles.hero}>
        <span className={styles.eyebrow}>
          GitHub Analytics
        </span>

        <h1>
          Dados de desenvolvedores
          <span>
            {" "}
            transformados em insights.
          </span>
        </h1>

        <p>
          Consulte perfis públicos do
          GitHub e analise indicadores,
          linguagens, evolução dos
          projetos e repositórios em
          destaque.
        </p>

        <div className={styles.searchPanel}>
          <SearchBar
            onSearch={handleSearch}
            isLoading={isLoading}
          />

          <SearchHistory
            history={history}
            onSelect={handleSearch}
            onClear={clearHistory}
          />
        </div>
      </section>

      <section
        className={styles.content}
        aria-live="polite"
      >
        {isLoading && (
          <DashboardSkeleton />
        )}

        {!isLoading && error && (
          <ErrorState
            message={error}
            onRetry={
              lastUsername
                ? handleRetry
                : undefined
            }
          />
        )}

        {!isLoading &&
          !error &&
          !hasSearched && (
            <InitialState />
          )}

        {!isLoading &&
          !error &&
          hasSearched &&
          user && (
            <div
              className={
                styles.dashboardContent
              }
            >
              <UserProfile user={user} />

              <KpiGrid
                user={user}
                metrics={metrics}
              />

              {hasRepositories ? (
                <>
                  <section>
                    <div
                      className={
                        styles.sectionHeading
                      }
                    >
                      <div>
                        <span>
                          Visualização
                        </span>

                        <h2>
                          Panorama dos
                          projetos
                        </h2>
                      </div>
                    </div>

                    <div
                      className={
                        styles.chartGrid
                      }
                    >
                      <ChartCard
                        title="Linguagens mais utilizadas"
                        description="Quantidade de repositórios por linguagem principal."
                      >
                        <LanguagesChart
                          data={
                            metrics.languages
                          }
                        />
                      </ChartCard>

                      <ChartCard
                        title="Criação de repositórios"
                        description="Evolução anual dos projetos públicos."
                      >
                        <RepositoryTimelineChart
                          data={
                            metrics.repositoriesByYear
                          }
                        />
                      </ChartCard>

                      <ChartCard
                        title="Próprios versus forks"
                        description="Distribuição por origem dos repositórios."
                      >
                        <RepositoryTypesChart
                          data={
                            metrics.repositoryTypes
                          }
                        />
                      </ChartCard>

                      <ChartCard
                        title="Repositórios em destaque"
                        description="Projetos com maior número de estrelas."
                      >
                        <TopRepositoriesChart
                          repositories={
                            repositories
                          }
                        />
                      </ChartCard>
                    </div>
                  </section>

                  <section>
                    <div
                      className={
                        styles.sectionHeading
                      }
                    >
                      <div>
                        <span>
                          Exploração
                        </span>

                        <h2>
                          Repositórios
                          públicos
                        </h2>
                      </div>

                      <strong>
                        {
                          filteredRepositories.length
                        }{" "}
                        de{" "}
                        {
                          repositories.length
                        }
                      </strong>
                    </div>

                    <RepositoryFilters
                      filters={filters}
                      languages={
                        availableLanguages
                      }
                      onChange={
                        setFilters
                      }
                    />

                    <div
                      className={
                        styles.repositoryList
                      }
                    >
                      <RepositoryList
                        repositories={
                          filteredRepositories
                        }
                      />
                    </div>
                  </section>
                </>
              ) : (
                <EmptyState />
              )}
            </div>
          )}
      </section>
    </main>
  )
}