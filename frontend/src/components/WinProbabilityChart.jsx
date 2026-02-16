import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'

const WinProbabilityChart = ({ winProbData, home, away, off }) => {
  // Store the currently hovered point
  const [hoveredPoint, setHoveredPoint] = useState(null)

  // Decide the percentages to show (default to last point if not hovering)
  const currentPoint = hoveredPoint || winProbData[winProbData.length - 1]
  const homePercent = currentPoint.homeWinPercentage.toFixed(1)
  const awayPercent = (100 - homePercent).toFixed(1)

  return (
    <div className="mb-6 border rounded p-4 bg-gray-50">
      <h2 className="text-2xl font-semibold mb-2">Win Probability</h2>

      {/* Teams + Dynamic WP */}
      <div className="flex justify-between mb-2 items-center">
        {/* Away Team */}
        <div className="flex flex-col items-start">
            <img src={away.team.logo} alt={away.team.displayName} className='h-12 w-12'/>
          <span className="font-bold text-gray-700">{away.team.abbreviation}</span>
          <span className="text-sm text-gray-500">{awayPercent}%</span>
        </div>

        {/* Home Team */}
        <div className="flex flex-col items-end">
            <img src={home.team.logo} alt={home.team.displayName} className='h-12 w-12'/>
          <span className="font-bold text-gray-700">{home.team.abbreviation}</span>
          <span className="text-sm text-gray-500">{homePercent}%</span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 flex">
        <ResponsiveContainer>
          <LineChart
            data={winProbData}
            margin={{ top: 10, right: 20, left: 20, bottom: 24 }}
            onMouseMove={(state) => {
              if (state && state.activeTooltipIndex !== undefined) {
                setHoveredPoint(winProbData[state.activeTooltipIndex])
              }
            }}
            onMouseLeave={() => setHoveredPoint(null)} // fallback to last point
          >
            <XAxis dataKey="playId" hide />
            <YAxis
                domain={[0, 100]}
                ticks={[0, 50, 100]}
                tickFormatter={(val) => {
                    if (val === 0 || val === 100) return '100%'
                    return '50%'
                }}
            />


            <defs>
              <linearGradient id="splitColors" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={`#${home.team.color}`} />
                <stop offset={off} stopColor={`#${home.team.color}`} />
                <stop offset={off} stopColor={`#${away.team.color}`} />
                <stop offset="100%" stopColor={`#${away.team.color}`} />
              </linearGradient>
            </defs>

            <ReferenceLine y={50} stroke="gray" strokeDasharray="3 3" />

            <Line
              type="monotone"
              dataKey="homeWinPercentage"
              stroke="url(#splitColors)"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 8 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default WinProbabilityChart
