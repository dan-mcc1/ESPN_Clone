import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import sports from '../sports'

const API_BASE = 'http://localhost:8000/api'

function Scoreboard() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedIndex, setSelectedIndex] = useState(() => {
    const sportParam = searchParams.get('sport')
    const leagueParam = searchParams.get('league')
    if (sportParam && leagueParam) {
      const index = sports.findIndex(s => s.sport === sportParam && s.league === leagueParam)
      return index >= 0 ? index : 0
    }
    return 0
  })
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const selectedSport = sports[selectedIndex]
  const liveEvents =
  data?.events?.filter(event =>
    event.competitions[0].status.type.state === 'in'
  ) || []


useEffect(() => {
  fetchScoreboard() // call immediately on mount / when selectedIndex changes
  const interval = setInterval(fetchScoreboard, 30000)
  return () => clearInterval(interval)
}, [selectedIndex])



  useEffect(() => {
    setSearchParams({ sport: selectedSport.sport, league: selectedSport.league })
  }, [selectedIndex, selectedSport.sport, selectedSport.league, setSearchParams])

  const fetchScoreboard = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE}/scoreboard/${selectedSport.sport}/${selectedSport.league}`)
      if (!response.ok) throw new Error('Failed to fetch data')
      const result = await response.json()
      setData(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-2">Live Scoreboard</h2>
<p className="text-gray-600 mb-4">
  Games currently in progress
</p>

      <select value={selectedIndex} onChange={(e) => setSelectedIndex(Number(e.target.value))} className="mb-4 p-2 border rounded">
        {sports.map((s, index) => (
          <option key={index} value={index}>{s.label}</option>
        ))}
      </select>
      {loading && <p className="text-blue-500">Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      {liveEvents.length === 0 && !loading && (
  <p className="text-gray-500">
    No live games right now for this league.
  </p>
)}

{liveEvents.map(event => {
  const competition = event.competitions[0]
  const home = competition.competitors.find(c => c.homeAway === 'home')
  const away = competition.competitors.find(c => c.homeAway === 'away')
  const status = competition.status

  return (
    <Link
      key={event.id}
      to={`/game/${selectedSport.sport}/${selectedSport.league}/${event.id}`}
      className="bg-white p-4 rounded shadow hover:bg-gray-50 transition block border-l-4 border-red-600"
    >
      {/* LIVE header */}
      <div className="flex justify-between items-center mb-2">
        <span className="text-red-600 font-bold animate-pulse">
          ● LIVE
        </span>
        <span className="text-sm text-gray-600">
          {status.type.shortDetail}
        </span>
      </div>

      {/* Teams + Scores */}
      {[away, home].map(team => (
        <div
          key={team.id}
          className="flex justify-between items-center mt-2"
        >
          <div className="flex items-center gap-3">
            <img
              src={team.team.logo}
              alt={team.team.displayName}
              className="w-8 h-8"
            />
            <span className="font-medium">
              {team.team.displayName}
            </span>
          </div>

          <span className="text-2xl font-bold">
            {team.score}
          </span>
        </div>
      ))}

      {/* Watch button */}
      {competition.broadcast && (
        <div className="mt-3">
          <button className="w-full bg-red-600 text-white py-2 rounded font-semibold hover:bg-red-700 transition">
            ▶ Watch Live on {competition.broadcast}
          </button>
        </div>
      )}
    </Link>
  )
})}

    </div>
  )
}

export default Scoreboard