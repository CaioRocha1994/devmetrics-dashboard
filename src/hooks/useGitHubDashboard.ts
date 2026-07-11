import {
  useCallback,
  useMemo,
  useState,
} from "react"

import {
  getDeveloperData,
  GitHubApiError,
} from "../services/githubApi"

import type {
  GitHubRepository,
  GitHubUser,
} from "../types/github"

import { calculateDashboardMetrics } from "../utils/metrics"

interface DashboardState {
  user: GitHubUser | null
  repositories: GitHubRepository[]
  isLoading: boolean
  error: string | null
  hasSearched: boolean
}

const initialState: DashboardState = {
  user: null,
  repositories: [],
  isLoading: false,
  error: null,
  hasSearched: false,
}

export function useGitHubDashboard() {
  const [state, setState] =
    useState<DashboardState>(initialState)

  const metrics = useMemo(
    () =>
      calculateDashboardMetrics(
        state.repositories,
      ),
    [state.repositories],
  )

  const searchDeveloper = useCallback(
    async (username: string) => {
      setState((currentState) => ({
        ...currentState,
        isLoading: true,
        error: null,
        hasSearched: true,
      }))

      try {
        const data =
          await getDeveloperData(username)

        setState({
          user: data.user,
          repositories: data.repositories,
          isLoading: false,
          error: null,
          hasSearched: true,
        })
      } catch (error) {
        const message =
          error instanceof GitHubApiError
            ? error.message
            : "Ocorreu um erro inesperado ao carregar os dados."

        setState({
          user: null,
          repositories: [],
          isLoading: false,
          error: message,
          hasSearched: true,
        })
      }
    },
    [],
  )

  return {
    ...state,
    metrics,
    searchDeveloper,
  }
}