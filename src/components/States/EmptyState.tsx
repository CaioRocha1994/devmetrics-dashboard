import { FiInbox } from "react-icons/fi"

import styles from "./States.module.css"

interface EmptyStateProps {
  title?: string
  description?: string
}

export function EmptyState({
  title = "Nenhum dado disponível",
  description = "O perfil ainda não possui repositórios públicos.",
}: EmptyStateProps) {
  return (
    <div className={styles.state}>
      <FiInbox aria-hidden="true" />

      <h3>{title}</h3>

      <p>{description}</p>
    </div>
  )
}