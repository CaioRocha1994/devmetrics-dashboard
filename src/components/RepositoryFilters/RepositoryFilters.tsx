import {
  FiFilter,
  FiSearch,
} from "react-icons/fi"

import type { RepositoryFilters as RepositoryFiltersType } from "../../types/dashboard"

import styles from "./RepositoryFilters.module.css"

interface RepositoryFiltersProps {
  filters: RepositoryFiltersType
  languages: string[]
  onChange: (
    filters: RepositoryFiltersType,
  ) => void
}

export function RepositoryFilters({
  filters,
  languages,
  onChange,
}: RepositoryFiltersProps) {
  return (
    <div className={styles.filters}>
      <label className={styles.searchField}>
        <FiSearch aria-hidden="true" />
        <br/>
        <input
          type="search"
          value={filters.search}
          onChange={(event) =>
            onChange({
              ...filters,
              search: event.target.value,
            })
          }
          placeholder="Pesquisar repositório..."
        />
      </label>

      <label className={styles.selectField}>
        <span>
          <FiFilter aria-hidden="true" />

          Linguagem
        </span>

        <select
          value={filters.language}
          onChange={(event) =>
            onChange({
              ...filters,
              language:
                event.target.value,
            })
          }
        >
          <option value="all">
            Todas
          </option>

          {languages.map((language) => (
            <option
              key={language}
              value={language}
            >
              {language}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.selectField}>
        <span>Tipo</span>

        <select
          value={filters.type}
          onChange={(event) =>
            onChange({
              ...filters,
              type: event.target
                .value as RepositoryFiltersType["type"],
            })
          }
        >
          <option value="all">
            Todos
          </option>

          <option value="own">
            Próprios
          </option>

          <option value="forks">
            Forks
          </option>

          <option value="archived">
            Arquivados
          </option>
        </select>
      </label>

      <label className={styles.selectField}>
        <span>Ordenar</span>

        <select
          value={filters.sort}
          onChange={(event) =>
            onChange({
              ...filters,
              sort: event.target
                .value as RepositoryFiltersType["sort"],
            })
          }
        >
          <option value="stars">
            Mais estrelas
          </option>

          <option value="forks">
            Mais forks
          </option>

          <option value="issues">
            Mais issues
          </option>

          <option value="updated">
            Atualização recente
          </option>

          <option value="name">
            Nome A–Z
          </option>
        </select>
      </label>
    </div>
  )
}