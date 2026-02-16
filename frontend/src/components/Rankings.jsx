import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import sports from '../sports'

const API_BASE = 'http://localhost:8000/api'

function Rankings() {
  // Filter to only college sports that have rankings
  const collegeSports = sports.filter(s =>
    s.league.includes('college') ||
    (s.sport === 'football' && s.league === 'college-football')
  )

  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedIndex, setSelectedIndex] = useState(() => {
    const sportParam = searchParams.get('sport')
    const leagueParam = searchParams.get('league')
    if (sportParam && leagueParam) {
      const index = collegeSports.findIndex(s => s.sport === sportParam && s.league === leagueParam)
      return index >= 0 ? index : 0
    }
    return 0
  })
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const selectedSport = collegeSports[selectedIndex]

  useEffect(() => {
    fetchRankings()
  }, [selectedIndex])

  useEffect(() => {
    setSearchParams({ sport: selectedSport.sport, league: selectedSport.league })
  }, [selectedIndex, selectedSport.sport, selectedSport.league, setSearchParams])

  useEffect(() => {
  const sportParam = searchParams.get('sport')
  const leagueParam = searchParams.get('league')

  if (sportParam && leagueParam) {
    const index = collegeSports.findIndex(
      s => s.sport === sportParam && s.league === leagueParam
    )

    if (index >= 0 && index !== selectedIndex) {
      setSelectedIndex(index)
    }
  }
}, [searchParams, collegeSports, selectedIndex])


  const fetchRankings = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE}/rankings/${selectedSport.sport}/${selectedSport.league}`)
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
      <h2 className="text-3xl font-bold mb-4">Rankings</h2>
      <select value={selectedIndex} onChange={(e) => setSelectedIndex(Number(e.target.value))} className="mb-4 p-2 border rounded">
        {collegeSports.map((s, index) => (
          <option key={index} value={index}>{s.label}</option>
        ))}
      </select>
      {loading && <p className="text-blue-500">Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      {data && data.rankings && (
        <div className="grid gap-4">
          {data.rankings.map(ranking => (
            <div key={ranking.id} className="bg-white p-4 rounded shadow">
              <h3 className="text-xl font-semibold">{ranking.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{ranking.shortHeadline}</p>
              <ul className="mt-2">
                {ranking.ranks.slice(0, 25).map(rank => (
                  <li key={rank.team.id} className="py-3 border-b border-gray-100 last:border-b-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="font-bold text-lg mr-3 w-8 text-center">{rank.current}</span>
                        <Link to={`/team/${selectedSport.sport}/${selectedSport.league}/${rank.team.id}`} className="flex items-center hover:bg-gray-50 rounded p-1 -m-1">
                          <img src={rank.team.logo} alt={rank.team.displayName} className="w-10 h-10 mr-3" />
                          <div>
                            <div className="font-medium">{rank.team.location} {rank.team.name}</div>
                            <div className="text-sm text-gray-600">
                              {rank.recordSummary && <span>{rank.recordSummary}</span>}
                              {rank.team.groups && (
                                <span className="ml-2">• {rank.team.groups.shortName}</span>
                              )}
                              {rank.trend !== "-" && <span className="ml-2">({rank.trend})</span>}
                            </div>
                          </div>
                        </Link>
                      </div>
                      <div className="text-right">
                        {rank.points && <div className="font-medium">{rank.points} pts</div>}
                        {rank.firstPlaceVotes > 0 && <div className="text-sm text-gray-600">({rank.firstPlaceVotes})</div>}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Rankings