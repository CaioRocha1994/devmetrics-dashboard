import {
  FiCode,
  FiGitBranch,
  FiGitPullRequest,
  FiStar,
  FiUsers,
} from "react-icons/fi"

import { GoRepo } from "react-icons/go"

import type {
  DashboardMetrics,
  GitHubUser,
} from "../../types/github"

import { formatNumber } from "../../utils/formatters"

import { KpiCard } from "../KpiCard/KpiCard"

import styles from "./KpiGrid.module.css"

interface KpiGridProps {
  user: GitHubUser
  metrics: DashboardMetrics
}

export function KpiGrid({
  user,
  metrics,
}: KpiGridProps) {
  const cards = [
    {
      title: "Repositórios",
      value: formatNumber(
        user.public_repos,
      ),
      description:
        "Repositórios públicos no perfil",
      icon: GoRepo,
    },
    {
      title: "Seguidores",
      value: formatNumber(user.followers),
      description: `${formatNumber(
        user.following,
      )} perfis seguindo`,
      icon: FiUsers,
    },
    {
      title: "Estrelas",
      value: formatNumber(
        metrics.totalStars,
      ),
      description:
        "Soma das estrelas recebidas",
      icon: FiStar,
    },
    {
      title: "Forks",
      value: formatNumber(
        metrics.totalForks,
      ),
      description:
        "Soma dos forks dos repositórios",
      icon: FiGitBranch,
    },
    {
      title: "Issues abertas",
      value: formatNumber(
        metrics.totalOpenIssues,
      ),
      description:
        "Issues abertas nos projetos",
      icon: FiGitPullRequest,
    },
    {
      title: "Linguagem principal",
      value: metrics.mainLanguage,
      description:
        "Mais frequente nos repositórios",
      icon: FiCode,
    },
  ]

  return (
    <section
      className={styles.grid}
      aria-label="Indicadores principais"
    >
      {cards.map((card) => (
        <KpiCard
          key={card.title}
          {...card}
        />
      ))}
    </section>
  )
}