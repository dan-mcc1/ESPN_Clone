import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import sports from '../sports'

const API_BASE = 'http://localhost:8000/api'

function News() {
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
    fetchNews()
  }, [selectedIndex])

  useEffect(() => {
    setSearchParams({ sport: selectedSport.sport, league: selectedSport.league })
  }, [selectedIndex, selectedSport.sport, selectedSport.league, setSearchParams])

  const fetchNews = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE}/news/${selectedSport.sport}/${selectedSport.league}`)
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
      <h2 className="text-3xl font-bold mb-4">News</h2>
      <select value={selectedIndex} onChange={(e) => setSelectedIndex(Number(e.target.value))} className="mb-4 p-2 border rounded">
        {sports.map((s, index) => (
          <option key={index} value={index}>{s.label}</option>
        ))}
      </select>
      {loading && <p className="text-blue-500">Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      {data && (
        <div className="grid gap-4">
          {data.articles.map(article => (
            <div key={article.dataSourceIdentifier} className="bg-white p-4 rounded shadow">
              <h3 className="text-xl font-semibold">{article.headline}</h3>
              <p className="text-gray-700 mt-2">{article.description}</p>
              <a href={article.links.web.href} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline mt-2 inline-block">Read more</a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default News