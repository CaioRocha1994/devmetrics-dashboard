import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import type { GitHubRepository } from "../../types/github"

interface TopRepositoriesChartProps {
  repositories: GitHubRepository[]
}

export function TopRepositoriesChart({
  repositories,
}: TopRepositoriesChartProps) {
  const data = [...repositories]
    .sort(
      (
        firstRepository,
        secondRepository,
      ) =>
        secondRepository.stargazers_count -
        firstRepository.stargazers_count,
    )
    .slice(0, 7)
    .map((repository) => ({
      name:
        repository.name.length > 16
          ? `${repository.name.slice(
              0,
              16,
            )}…`
          : repository.name,
      stars:
        repository.stargazers_count,
    }))

  return (
    <ResponsiveContainer
      width="100%"
      height="100%"
    >
      <BarChart
        data={data}
        margin={{
          left: -18,
          right: 12,
        }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="#e2e8f0"
        />

        <XAxis
          dataKey="name"
          interval={0}
          angle={-18}
          textAnchor="end"
          height={58}
          tick={{ fontSize: 11 }}
        />

        <YAxis
          allowDecimals={false}
          tick={{ fontSize: 12 }}
        />

        <Tooltip />

        <Bar
          dataKey="stars"
          fill="#60a5fa"
          radius={[8, 8, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}