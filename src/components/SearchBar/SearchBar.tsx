import {
  useState,
} from "react"

import type {
  FormEvent,
} from "react"


import {
  FiSearch,
  FiX,
} from "react-icons/fi"

import styles from "./SearchBar.module.css"

interface SearchBarProps {
  onSearch: (username: string) => void
  isLoading: boolean
}

export function SearchBar({
  onSearch,
  isLoading,
}: SearchBarProps) {
  const [username, setUsername] =
    useState("")

  const [validationError, setValidationError] =
    useState("")

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    const normalizedUsername =
      username.trim()

    if (!normalizedUsername) {
      setValidationError(
        "Digite um nome de usuário.",
      )

      return
    }

    setValidationError("")

    onSearch(normalizedUsername)
  }

  function handleClear() {
    setUsername("")
    setValidationError("")
  }

  return (
    <div className={styles.wrapper}>
      <form
        className={styles.form}
        onSubmit={handleSubmit}
        noValidate
      >
        <div className={styles.inputWrapper}>
          <FiSearch
            className={styles.searchIcon}
            aria-hidden="true"
          />

          <input
            className={styles.input}
            type="text"
            value={username}
            onChange={(event) => {
              setUsername(event.target.value)

              if (validationError) {
                setValidationError("")
              }
            }}
            placeholder="Ex.: torvalds, gaearon..."
            aria-label="Usuário do GitHub"
            aria-invalid={Boolean(
              validationError,
            )}
            autoComplete="off"
          />

          {username && (
            <button
              className={styles.clearButton}
              type="button"
              onClick={handleClear}
              aria-label="Limpar pesquisa"
            >
              <FiX aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          className={styles.submitButton}
          type="submit"
          disabled={isLoading}
        >
          {isLoading
            ? "Consultando..."
            : "Analisar perfil"}
        </button>
      </form>

      {validationError && (
        <p
          className={
            styles.validationError
          }
          role="alert"
        >
          {validationError}
        </p>
      )}
    </div>
  )
}