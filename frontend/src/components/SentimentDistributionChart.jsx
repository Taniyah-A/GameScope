import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts'

function SentimentDistributionChart({ overview }) {
  const chartData = [
    {
      name: 'Positive',
      value: overview?.positive_reviews ?? 0,
    },
    {
      name: 'Negative',
      value: overview?.negative_reviews ?? 0,
    },
  ]

  const COLORS = ['#22c55e', '#ef4444']

  const totalReviews = chartData.reduce(
    (total, item) => total + item.value,
    0
  )

  if (totalReviews === 0) {
    return (
      <p className="chart-empty">
        No sentiment data available yet.
      </p>
    )
  }

  return (
    <div
      className="chart-container"
      style={{
        width: '100%',
        height: '360px',
        minWidth: 0,
        minHeight: '360px',
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="45%"
            innerRadius={75}
            outerRadius={115}
            paddingAngle={4}
            dataKey="value"
            nameKey="name"
          >
            {chartData.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              backgroundColor: '#13161e',
              border: '1px solid #252a36',
              borderRadius: '8px',
              color: '#f5f5f7',
            }}
          />

          <Legend verticalAlign="bottom" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default SentimentDistributionChart