import type { GitHubRepository } from "../../types/github"

import { RepositoryCard } from "../RepositoryCard/RepositoryCard"

import styles from "./RepositoryList.module.css"

interface RepositoryListProps {
  repositories: GitHubRepository[]
}

export function RepositoryList({
  repositories,
}: RepositoryListProps) {
  if (repositories.length === 0) {
    return (
      <div className={styles.empty}>
        <h3>
          Nenhum repositório encontrado
        </h3>

        <p>
          Ajuste os filtros utilizados.
        </p>
      </div>
    )
  }

  return (
    <div className={styles.grid}>
      {repositories.map((repository) => (
        <RepositoryCard
          key={repository.id}
          repository={repository}
        />
      ))}
    </div>
  )
}