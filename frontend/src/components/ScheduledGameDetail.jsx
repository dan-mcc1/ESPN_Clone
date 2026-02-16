import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import sports from '../sports'

const API_BASE = 'http://localhost:8000/api'

function ScheduledGameDetail() {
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

  const box = data.boxscore
  const header = data.header

  const away = box.teams.find(t => t.homeAway === 'away')
  const home = box.teams.find(t => t.homeAway === 'home')

  return (
    <div className="max-w-5xl mx-auto p-4">
      {/* Header / Game Info */}
      <div className="bg-white p-6 rounded shadow mb-6">
        
        <div className="bg-white p-6 rounded shadow mb-6 text-center">
    <div className="flex items-center justify-between text-xl mb-2">
      {/* Away Team */}
      <div className="flex flex-col items-center">
        <img
          src={away.team.logo}
          alt={away.team.displayName}
          className="w-16 h-16 mb-1"
        />
        <span className="font-bold text-2xl">{away.team.displayName}</span>
        <span className="text-sm text-gray-600">{away.team.abbreviation}</span>
      </div>

      {/* Home Team */}
      <div className="flex flex-col items-center">
        <img
          src={home.team.logo}
          alt={home.team.displayName}
          className="w-16 h-16 mb-1"
        />
        <span className="font-bold text-2xl">{home.team.displayName}</span>
        <span className="text-sm text-gray-600">{home.team.abbreviation}</span>
      </div>
    </div>
  </div>
      

        {/* Links */}
        {header.links && (
          <div className="mt-2">
            {header.links.map(link => (
              <a key={link.href} href={link.href} target="_blank" className="text-blue-500 mr-4">
                {link.text}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Boxscore Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {box.teams.map(teamStats => (
          <div key={teamStats.team.id} className="border rounded p-4">
            <div className="flex items-center mb-4">
              <img src={teamStats.team.logo} alt={teamStats.team.displayName} className="w-12 h-12 mr-3" />
              <div>
                <h3 className="text-lg font-semibold">{teamStats.team.displayName}</h3>
                <p className="text-sm text-gray-600">{teamStats.homeAway === 'home' ? 'Home' : 'Away'}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {teamStats.statistics.map(stat => (
                <div key={stat.name} className="text-sm">
                  {stat.abbreviation ?  (<span className="font-medium" title={stat.label}>{stat.abbreviation}: {stat.displayValue}</span>) : (<span className="font-medium">{stat.label}: {stat.displayValue}</span>)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

    {/* Team Leaders */}
    {data.leaders && (
    <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">Team Leaders</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Away team first */}
        {['away', 'home'].map(homeAway => {
            const teamLeader = data.leaders.find(
            l => data.boxscore.teams.find(t => t.team.id === l.team.id)?.homeAway === homeAway
            )
            if (!teamLeader) return null

            return (
            <div key={teamLeader.team.id} className="border rounded p-4">
                <div className="grid grid-cols-1 gap-2">
                {teamLeader.leaders.map(stat => (
                    <div key={stat.name} className="mb-2">
                    <h4 className="font-medium">{stat.displayName}</h4>
                    {stat.leaders.map(player => (
                        <div key={player.athlete.id} className="flex items-center gap-2 text-sm">
                        <img
                            src={player.athlete.headshot.href}
                            alt={player.athlete.displayName}
                            className="w-28 h-20 rounded-full"
                        />
                        <div>
                            <a
                            href={player.athlete.links?.[0]?.href}
                            target="_blank"
                            className="text-blue-500"
                            >
                            #{player.athlete.jersey} {player.athlete.displayName}
                            </a>
                            : {player.displayValue}
                        </div>
                        </div>
                    ))}
                    </div>
                ))}
                </div>
            </div>
            )
        })}
        </div>
    </div>
    )}


      {/* Last 5 Games */}
      {data.lastFiveGames && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">Last 5 Games</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.lastFiveGames.map(lfg => (
              <div key={lfg.team.id} className="border rounded p-3">
                <h3 className="font-medium">{lfg.team.displayName}</h3>
                {lfg.events?.map((e, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span>{e.atVs === 'vs' ? 'vs' : '@'} {e.opponent.displayName}</span>
                    <span>{e.score} ({e.gameResult})</span>
                  </div>
                ))}
                <a href={lfg.team.links?.[0]?.href} target="_blank" className="text-blue-500 text-sm">Clubhouse</a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Season Series */}
{data.seasonseries && data.seasonseries.length > 0 && (
  <div className="mb-6">
    <h2 className="text-2xl font-semibold mb-4">Season Series</h2>
    {data.seasonseries.map((series, idx) => (
      <div key={idx} className="border rounded p-4 mb-4">
        <h3 className="text-lg font-semibold">{series.title} - {series.seriesScore}</h3>
        <p className="text-sm text-gray-600">{series.summary}</p>
        {series.events.map(event => (
          <div key={event.id} className="mt-2 p-2 border rounded bg-gray-50">
            <p className="text-sm font-medium">{event.statusType.shortDetail}</p>
            <div className="flex items-center gap-4 mt-1">
              {event.competitors.map(c => (
                <div key={c.team.displayName} className="flex items-center gap-2">
                  <img src={c.team.logo} alt={c.team.displayName} className="w-8 h-8" />
                  <span>{c.team.displayName} ({c.score})</span>
                </div>
              ))}
            </div>
            {event.links?.length > 0 && (
              <p className="mt-1 text-sm">
                <a href={event.links[0].href} target="_blank" className="text-blue-500">
                  {event.links[0].text}
                </a>
              </p>
            )}
          </div>
        ))}
      </div>
    ))}
  </div>
)}

{/* Injuries */}
{data.injuries && data.injuries.length > 0 && (
  <div className="mb-6">
    <h2 className="text-2xl font-semibold mb-4">Injuries</h2>
    {data.injuries.map(team => (
      <div key={team.team.displayName} className="border rounded p-4 mb-4">
        <h3 className="text-lg font-semibold">{team.team.displayName}</h3>
        {team.injuries.map((injury, idx) => (
          <div key={idx} className="flex items-center gap-3 mt-2 p-2 border rounded bg-gray-50">
            <img
              src={injury.athlete.headshot.href}
              alt={injury.athlete.fullName}
              className="w-28 h-20 rounded-full"
            />
            <div className="text-sm">
              <p><strong>{injury.athlete.fullName}</strong> - {injury.athlete.position.displayName}</p>
              <p>Status: {injury.status}</p>
              <p>Injury: {injury.details.type} ({injury.details.detail}, {injury.details.side})</p>
            </div>
          </div>
        ))}
      </div>
    ))}
  </div>
)}


{/* Standings Section */}
{data.standings && data.standings.groups && data.standings.groups.length > 0 && (
  <div className="mb-6">
    <h2 className="text-2xl font-semibold mb-4">{data.standings.header}</h2>
    {data.standings.groups.map((group, idx) => (
      <div key={idx} className="border rounded p-4 mb-4">
        <h3 className="text-lg font-semibold mb-2">
          {group.conferenceHeader} - {group.divisionHeader}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {group.standings.entries.map(team => (
            <div key={team.id} className="flex items-center gap-3 p-2 border rounded bg-gray-50">
              <img
                src={team.logo[0]?.href}
                alt={team.team}
                className="w-12 h-12"
              />
              <div className="text-sm">
                <a href={team.link} target="_blank" className="font-medium text-blue-500">
                  {team.team}
                </a>
                <div className="flex gap-2 mt-1">
                  {team.stats.map(stat => (
                    <span key={stat.name}>
                      <strong>{stat.abbreviation}:</strong> {stat.displayValue}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2 text-sm">
          <a href={group.href} target="_blank" className="text-blue-500">
            See full standings
          </a>
        </p>
      </div>
    ))}
  </div>
)}



      {/* Event Links */}
      {data.links && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">Links</h2>
          <ul className="list-disc list-inside text-blue-500">
            {data.links.map((link, i) => (
              <li key={i}><a href={link.href} target="_blank">{link.text}</a></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}



export default ScheduledGameDetail
