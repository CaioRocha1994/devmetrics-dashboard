import {
  FiAlertTriangle,
  FiRefreshCw,
} from "react-icons/fi"

import styles from "./States.module.css"

interface ErrorStateProps {
  message: string
  onRetry?: () => void
}

export function ErrorState({
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      className={`${styles.state} ${styles.errorState}`}
      role="alert"
    >
      <FiAlertTriangle
        aria-hidden="true"
      />

      <h3>
        Não foi possível carregar os dados
      </h3>

      <p>{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
        >
          <FiRefreshCw
            aria-hidden="true"
          />

          Tentar novamente
        </button>
      )}
    </div>
  )
}