import {
  FiBriefcase,
  FiCalendar,
  FiExternalLink,
  FiMapPin,
  FiUsers,
} from "react-icons/fi"

import type { GitHubUser } from "../../types/github"

import {
  formatAccountAge,
  formatDate,
} from "../../utils/formatters"

import styles from "./UserProfile.module.css"

interface UserProfileProps {
  user: GitHubUser
}

export function UserProfile({
  user,
}: UserProfileProps) {
  return (
    <article className={styles.profile}>
      <img
        className={styles.avatar}
        src={user.avatar_url}
        alt={`Avatar de ${
          user.name ?? user.login
        }`}
      />

      <div className={styles.content}>
        <div className={styles.heading}>
          <div>
            <p className={styles.username}>
              @{user.login}
            </p>

            <h2>
              {user.name ?? user.login}
            </h2>
          </div>

          <a
            className={styles.profileLink}
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
          >
            Ver perfil

            <FiExternalLink
              aria-hidden="true"
            />
          </a>
        </div>

        <p className={styles.bio}>
          {user.bio ??
            "Este usuário ainda não adicionou uma biografia pública."}
        </p>

        <div className={styles.metadata}>
          {user.location && (
            <span>
              <FiMapPin aria-hidden="true" />

              {user.location}
            </span>
          )}

          {user.company && (
            <span>
              <FiBriefcase
                aria-hidden="true"
              />

              {user.company}
            </span>
          )}

          <span>
            <FiUsers aria-hidden="true" />

            {user.followers} seguidores
          </span>

          <span
            title={`Criada em ${formatDate(
              user.created_at,
            )}`}
          >
            <FiCalendar
              aria-hidden="true"
            />

            Conta há{" "}
            {formatAccountAge(
              user.created_at,
            )}
          </span>
        </div>
      </div>
    </article>
  )
}