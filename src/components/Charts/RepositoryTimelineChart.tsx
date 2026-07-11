import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import type { YearMetric } from "../../types/github"

interface RepositoryTimelineChartProps {
  data: YearMetric[]
}

export function RepositoryTimelineChart({
  data,
}: RepositoryTimelineChartProps) {
  return (
    <ResponsiveContainer
      width="100%"
      height="100%"
    >
      <AreaChart
        data={data}
        margin={{
          left: -18,
          right: 12,
        }}
      >
        <defs>
          <linearGradient
            id="timelineFill"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="5%"
              stopColor="#2563eb"
              stopOpacity={0.28}
            />

            <stop
              offset="95%"
              stopColor="#2563eb"
              stopOpacity={0.02}
            />
          </linearGradient>
        </defs>

        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="#e2e8f0"
        />

        <XAxis
          dataKey="year"
          tick={{ fontSize: 12 }}
        />

        <YAxis
          allowDecimals={false}
          tick={{ fontSize: 12 }}
        />

        <Tooltip />

        <Area
          type="monotone"
          dataKey="repositories"
          stroke="#2563eb"
          strokeWidth={3}
          fill="url(#timelineFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}