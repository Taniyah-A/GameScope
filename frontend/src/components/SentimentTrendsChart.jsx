import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'

function SentimentTrendsChart({ data = [] }) {
  const chartData = data.map((day) => ({
    date: day.date,
    Positive: Number(day.positive_reviews) || 0,
    Negative: Number(day.negative_reviews) || 0,
  }))

  if (!chartData.length) {
    return (
      <p className="chart-empty">
        No sentiment trend data available yet.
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
        <LineChart
          data={chartData}
          margin={{ top: 20, right: 20, left: 5, bottom: 10 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#252a36"
            vertical={false}
          />

          <XAxis
            dataKey="date"
            stroke="#9298a7"
            tick={{ fill: '#9298a7', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(date) => {
              const [, month, day] = date.split('-')
              return `${month}/${day}`
            }}
            interval={4}
          />

          <YAxis
            stroke="#9298a7"
            tick={{ fill: '#9298a7', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />

          <Tooltip
            labelFormatter={(date) => `Date: ${date}`}
            contentStyle={{
              backgroundColor: '#13161e',
              border: '1px solid #252a36',
              borderRadius: '8px',
              color: '#f5f5f7',
            }}
          />

          <Legend />

          <Line
            type="monotone"
            dataKey="Positive"
            stroke="#22c55e"
            strokeWidth={2.5}
            dot={{ r: 3 }}
            activeDot={{ r: 6 }}
          />

          <Line
            type="monotone"
            dataKey="Negative"
            stroke="#ef4444"
            strokeWidth={2.5}
            dot={{ r: 3 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default SentimentTrendsChart