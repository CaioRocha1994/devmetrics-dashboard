import {
  useCallback,
  useEffect,
  useState,
} from "react"

const STORAGE_KEY =
  "devmetrics:search-history"

const MAX_HISTORY_ITEMS = 5

function readHistory(): string[] {
  try {
    const storedValue =
      localStorage.getItem(STORAGE_KEY)

    return storedValue
      ? (JSON.parse(
          storedValue,
        ) as string[])
      : []
  } catch {
    return []
  }
}

export function useSearchHistory() {
  const [history, setHistory] =
    useState<string[]>(readHistory)

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(history),
    )
  }, [history])

  const addHistoryItem = useCallback(
    (username: string) => {
      const normalizedUsername =
        username.trim()

      if (!normalizedUsername) {
        return
      }

      setHistory((currentHistory) =>
        [
          normalizedUsername,
          ...currentHistory.filter(
            (item) =>
              item.toLowerCase() !==
              normalizedUsername.toLowerCase(),
          ),
        ].slice(0, MAX_HISTORY_ITEMS),
      )
    },
    [],
  )

  const clearHistory = useCallback(() => {
    setHistory([])

    localStorage.removeItem(
      STORAGE_KEY,
    )
  }, [])

  return {
    history,
    addHistoryItem,
    clearHistory,
  }
}