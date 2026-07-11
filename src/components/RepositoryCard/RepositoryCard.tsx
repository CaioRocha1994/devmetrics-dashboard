import {
  FiAlertCircle,
  FiArchive,
  FiExternalLink,
  FiGitBranch,
  FiStar,
} from "react-icons/fi"

import type { GitHubRepository } from "../../types/github"

import {
  formatDate,
  formatNumber,
} from "../../utils/formatters"

import styles from "./RepositoryCard.module.css"

interface RepositoryCardProps {
  repository: GitHubRepository
}

export function RepositoryCard({
  repository,
}: RepositoryCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div>
          <div className={styles.badges}>
            <span>
              {repository.visibility}
            </span>

            {repository.fork && (
              <span>fork</span>
            )}

            {repository.archived && (
              <span
                className={
                  styles.archivedBadge
                }
              >
                <FiArchive
                  aria-hidden="true"
                />

                arquivado
              </span>
            )}
          </div>

          <h3>{repository.name}</h3>
        </div>

        <a
          className={styles.link}
          href={repository.html_url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Abrir repositório ${repository.name}`}
        >
          <FiExternalLink
            aria-hidden="true"
          />
        </a>
      </div>

      <p className={styles.description}>
        {repository.description ??
          "Este repositório não possui uma descrição pública."}
      </p>

      {repository.topics.length > 0 && (
        <div className={styles.topics}>
          {repository.topics
            .slice(0, 4)
            .map((topic) => (
              <span key={topic}>
                {topic}
              </span>
            ))}
        </div>
      )}

      <div className={styles.footer}>
        <div className={styles.metrics}>
          {repository.language && (
            <span
              className={styles.language}
            >
              <i aria-hidden="true" />

              {repository.language}
            </span>
          )}

          <span>
            <FiStar aria-hidden="true" />

            {formatNumber(
              repository.stargazers_count,
            )}
          </span>

          <span>
            <FiGitBranch
              aria-hidden="true"
            />

            {formatNumber(
              repository.forks_count,
            )}
          </span>

          <span>
            <FiAlertCircle
              aria-hidden="true"
            />

            {formatNumber(
              repository.open_issues_count,
            )}
          </span>
        </div>

        <time
          dateTime={repository.updated_at}
        >
          Atualizado em{" "}
          {formatDate(
            repository.updated_at,
          )}
        </time>
      </div>
    </article>
  )
}