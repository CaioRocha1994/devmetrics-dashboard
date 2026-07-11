import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts"

import type { RepositoryTypeMetric } from "../../types/github"

interface RepositoryTypesChartProps {
  data: RepositoryTypeMetric[]
}

const COLORS = [
  "#2563eb",
  "#93c5fd",
]

export function RepositoryTypesChart({
  data,
}: RepositoryTypesChartProps) {
  return (
    <ResponsiveContainer
      width="100%"
      height="100%"
    >
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="48%"
          innerRadius={62}
          outerRadius={94}
          paddingAngle={4}
        >
          {data.map((entry, index) => (
            <Cell
              key={entry.name}
              fill={
                COLORS[
                  index % COLORS.length
                ]
              }
              stroke="transparent"
            />
          ))}
        </Pie>

        <Tooltip />

        <Legend
          verticalAlign="bottom"
          iconType="circle"
        />
      </PieChart>
    </ResponsiveContainer>
  )
}