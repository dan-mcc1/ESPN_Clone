import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import sports from '../sports'

const API_BASE = 'http://localhost:8000/api'

function Teams() {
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

  useEffect(() => {
    fetchTeams()
  }, [selectedIndex])

  useEffect(() => {
    setSearchParams({ sport: selectedSport.sport, league: selectedSport.league })
  }, [selectedIndex, selectedSport.sport, selectedSport.league, setSearchParams])

  const fetchTeams = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE}/teams/${selectedSport.sport}/${selectedSport.league}`)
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
      <h2 className="text-3xl font-bold mb-4">Teams</h2>
      <select value={selectedIndex} onChange={(e) => setSelectedIndex(Number(e.target.value))} className="mb-4 p-2 border rounded">
        {sports.map((s, index) => (
          <option key={index} value={index}>{s.label}</option>
        ))}
      </select>
      {loading && <p className="text-blue-500">Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      {data && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.sports[0].leagues[0].teams.map(team => (
            <Link key={team.team.id} to={`/team/${selectedSport.sport}/${selectedSport.league}/${team.team.id}`} className="bg-white p-4 rounded shadow flex items-center hover:bg-gray-50 transition-colors">
              <img src={team.team.logos[0].href} alt={team.team.name} className="w-16 h-16 mr-4" />
              <div>
                <h3 className="text-xl font-semibold">{team.team.displayName}</h3>
                <p className="text-gray-600">{team.team.location} {team.team.name}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Teams