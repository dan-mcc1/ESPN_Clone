import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import sports from '../sports'
import LiveGameDetail from './LiveGameDetail'
import ScheduledGameDetail from './ScheduledGameDetail'

const API_BASE = 'http://localhost:8000/api'

function GameDetail() {
  const { sport, league, eventId } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const currentSport = sports.find(s => s.sport === sport && s.league === league)
  const features = currentSport?.features || {
  periods: 4,
  hasFouls: false,
  hasTimeouts: false,
  lineScoreLabel: 'Score Breakdown',
  possession: false,
}

  useEffect(() => {
    const fetchGameDetails = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`${API_BASE}/game/${sport}/${league}/${eventId}`)
        if (!res.ok) throw new Error('Failed to fetch data')
        const json = await res.json()
        setData(json)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchGameDetails()
  }, [sport, league, eventId])

  if (loading) return <p className="text-blue-500">Loading...</p>
  if (error) return <p className="text-red-500">Error: {error}</p>
  if (!data) return <p>No data</p>

  const statusState = data.header.competitions[0].status.type.state;

return (
  <div>
    {statusState === 'pre' ? <ScheduledGameDetail data={data} features={features} /> : <LiveGameDetail data={data} features={features} />}
  </div>
);
}

export default GameDetail;
