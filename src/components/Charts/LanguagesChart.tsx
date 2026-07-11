import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import type { LanguageMetric } from "../../types/github"

interface LanguagesChartProps {
  data: LanguageMetric[]
}

export function LanguagesChart({
  data,
}: LanguagesChartProps) {
  return (
    <ResponsiveContainer
      width="100%"
      height="100%"
    >
      <BarChart
        data={data}
        layout="vertical"
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          horizontal={false}
          stroke="#e2e8f0"
        />

        <XAxis
          type="number"
          allowDecimals={false}
          tick={{ fontSize: 12 }}
        />

        <YAxis
          dataKey="name"
          type="category"
          width={86}
          tick={{ fontSize: 12 }}
        />

        <Tooltip
          cursor={{
            fill: "#eff6ff",
          }}
        />

        <Bar
          dataKey="value"
          fill="#2563eb"
          radius={[0, 8, 8, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}