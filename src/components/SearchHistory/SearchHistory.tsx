import {
  FiClock,
  FiTrash2,
} from "react-icons/fi"

import styles from "./SearchHistory.module.css"

interface SearchHistoryProps {
  history: string[]
  onSelect: (username: string) => void
  onClear: () => void
}

export function SearchHistory({
  history,
  onSelect,
  onClear,
}: SearchHistoryProps) {
  if (history.length === 0) {
    return null
  }

  return (
    <div className={styles.history}>
      <div className={styles.label}>
        <FiClock aria-hidden="true" />

        <span>Pesquisas recentes:</span>
      </div>

      <div className={styles.items}>
        {history.map((username) => (
          <button
            key={username}
            className={
              styles.historyButton
            }
            type="button"
            onClick={() =>
              onSelect(username)
            }
          >
            {username}
          </button>
        ))}
      </div>

      <button
        className={styles.clearButton}
        type="button"
        onClick={onClear}
        aria-label="Limpar histórico"
      >
        <FiTrash2 aria-hidden="true" />
      </button>
    </div>
  )
}