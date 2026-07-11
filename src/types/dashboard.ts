export type RepositorySort =
  | "stars"
  | "forks"
  | "issues"
  | "updated"
  | "name"

export type RepositoryTypeFilter =
  | "all"
  | "own"
  | "forks"
  | "archived"

export interface RepositoryFilters {
  search: string
  language: string
  type: RepositoryTypeFilter
  sort: RepositorySort
}