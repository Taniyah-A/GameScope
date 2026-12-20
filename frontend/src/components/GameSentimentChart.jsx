import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'

import { games } from '../data/games'

function GameSentimentChart({ data = [] }) {
  const chartData = data
    .filter((game) => game.game_id !== 'string')
    .map((game) => {
      const matchingGame = games.find(
        (item) => item.id === game.game_id
      )

      return {
        name: matchingGame?.title || game.game_id,
        Positive: Number(game.positive_reviews) || 0,
        Negative: Number(game.negative_reviews) || 0,
      }
    })

  if (!chartData.length) {
    return (
      <p className="chart-empty">
        No game analytics available yet.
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
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 20, left: 5, bottom: 20 }}
          barGap={8}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#252a36"
            vertical={false}
          />

          <XAxis
            dataKey="name"
            stroke="#9298a7"
            tick={{ fill: '#9298a7', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            interval={0}
          />

          <YAxis
            stroke="#9298a7"
            tick={{ fill: '#9298a7', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: '#13161e',
              border: '1px solid #252a36',
              borderRadius: '8px',
              color: '#f5f5f7',
            }}
          />

          <Legend />

          <Bar
            dataKey="Positive"
            fill="#22c55e"
            radius={[4, 4, 0, 0]}
          />

          <Bar
            dataKey="Negative"
            fill="#ef4444"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default GameSentimentChart