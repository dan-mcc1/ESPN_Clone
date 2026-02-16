// import { useState, useEffect } from 'react'
// import { Link, useSearchParams } from 'react-router-dom'
// import sports from '../sports'

// const API_BASE = 'http://localhost:8000/api'

// function Schedule() {
//   const [searchParams, setSearchParams] = useSearchParams()
//   const [selectedIndex, setSelectedIndex] = useState(() => {
//     const sportParam = searchParams.get('sport')
//     const leagueParam = searchParams.get('league')
//     if (sportParam && leagueParam) {
//       const index = sports.findIndex(s => s.sport === sportParam && s.league === leagueParam)
//       return index >= 0 ? index : 0
//     }
//     return 0
//   })
//   const [data, setData] = useState(null)
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState(null)
//   const [selectedDate, setSelectedDate] = useState(() => {
//   return new Date().toISOString().split('T')[0] // YYYY-MM-DD
// })


//   const selectedSport = sports[selectedIndex]

//   useEffect(() => {
//   fetchSchedule()
// }, [selectedIndex, selectedDate])


//   useEffect(() => {
//     setSearchParams({ sport: selectedSport.sport, league: selectedSport.league })
//   }, [selectedIndex, selectedSport.sport, selectedSport.league, setSearchParams])

//   const fetchSchedule = async () => {
//   setLoading(true)
//   setError(null)
//   try {
//     const formattedDate = selectedDate.replaceAll('-', '')
//     const response = await fetch(
//       `${API_BASE}/schedule/${selectedSport.sport}/${selectedSport.league}?date=${formattedDate}`
//     )
//     if (!response.ok) throw new Error('Failed to fetch data')
//     const result = await response.json()
//     setData(result)
//   } catch (err) {
//     setError(err.message)
//   } finally {
//     setLoading(false)
//   }
// }


//   return (
//     <div>
//       <h2 className="text-3xl font-bold mb-4">Schedule</h2>
//       <select value={selectedIndex} onChange={(e) => setSelectedIndex(Number(e.target.value))} className="mb-4 p-2 border rounded">
//         {sports.map((s, index) => (
//           <option key={index} value={index}>{s.label}</option>
//         ))}
//       </select>
//       {loading && <p className="text-blue-500">Loading...</p>}
//       {error && <p className="text-red-500">Error: {error}</p>}
//       {data?.leagues?.[0] && (
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 bg-white p-4 rounded shadow">
//           <div className="flex items-center gap-4">
//             {data.leagues[0].logos?.[0] && (
//               <img
//                 src={data.leagues[0].logos[0].href}
//                 alt={data.leagues[0].name}
//                 className="w-12 h-12"
//               />
//             )}
//             <div>
//               <h3 className="text-2xl font-bold">
//                 {data.leagues[0].abbreviation} Schedule
//               </h3>
//               <p className="text-sm text-gray-600">
//                 {data.leagues[0].season.displayName}
//               </p>
//             </div>
//           </div>

//           {/* Date picker */}
//           <div className="flex items-center gap-2">
//             <label className="text-sm font-medium">Date</label>
//             <input
//               type="date"
//               value={selectedDate}
//               min={data.leagues[0].calendarStartDate?.slice(0, 10)}
//               max={data.leagues[0].calendarEndDate?.slice(0, 10)}
//               onChange={(e) => setSelectedDate(e.target.value)}
//               className="border rounded px-2 py-1"
//             />
//           </div>
//         </div>
//       )}
//       {data && (
//         <div className="grid gap-4">
//           {data.events.map(event => (
//             <Link key={event.id} to={`/game/${event.id}`} className="bg-white p-4 rounded shadow hover:bg-gray-50 transition-colors block">
//               <h3 className="text-xl font-semibold">{event.name}</h3>
//               <p className="text-gray-600">Date: {new Date(event.date).toLocaleString()}</p>
//               <div className="mt-2">
//                 {event.competitions[0].competitors.map(team => (
//                   <span key={team.id} className="block">{team.team.displayName}</span>
//                 ))}
//               </div>
//               <p className="text-sm text-gray-600 mt-2">Status: {event.competitions[0].status.type.detail}</p>
//             </Link>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }

// export default Schedule

import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import sports from '../sports'

const API_BASE = 'http://localhost:8000/api'

function Schedule() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [selectedIndex, setSelectedIndex] = useState(() => {
    const sportParam = searchParams.get('sport')
    const leagueParam = searchParams.get('league')
    if (sportParam && leagueParam) {
      const index = sports.findIndex(
        s => s.sport === sportParam && s.league === leagueParam
      )
      return index >= 0 ? index : 0
    }
    return 0
  })

  const [selectedDate, setSelectedDate] = useState(() => {
    return searchParams.get('date') ||
      new Date().toISOString().slice(0, 10)
  })

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const selectedSport = sports[selectedIndex]

  /* -------------------------------
     Sync state FROM URL (Back/Forward)
  -------------------------------- */
  useEffect(() => {
    const sport = searchParams.get('sport')
    const league = searchParams.get('league')
    const date = searchParams.get('date')

    if (sport && league) {
      const index = sports.findIndex(
        s => s.sport === sport && s.league === league
      )
      if (index >= 0 && index !== selectedIndex) {
        setSelectedIndex(index)
      }
    }

    if (date && date !== selectedDate) {
      setSelectedDate(date)
    }
  }, [searchParams])

  /* -------------------------------
     Update URL when state changes
  -------------------------------- */
  useEffect(() => {
    setSearchParams({
      sport: selectedSport.sport,
      league: selectedSport.league,
      date: selectedDate
    })
  }, [selectedSport, selectedDate, setSearchParams])

  /* -------------------------------
     Fetch schedule
  -------------------------------- */
  useEffect(() => {
    const fetchSchedule = async () => {
      setLoading(true)
      setError(null)
      try {
        const formattedDate = selectedDate.replace(/-/g, '')
        const response = await fetch(
          `${API_BASE}/schedule/${selectedSport.sport}/${selectedSport.league}` +
          `?calendar=blacklist&dates=${formattedDate}`
        )

        if (!response.ok) throw new Error('Failed to fetch schedule')

        const result = await response.json()
        setData(result)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchSchedule()
  }, [selectedSport, selectedDate])

  /* -------------------------------
     Date helpers
  -------------------------------- */
  const shiftDate = (days) => {
    const d = new Date(selectedDate)
    d.setDate(d.getDate() + days)
    setSelectedDate(d.toISOString().slice(0, 10))
  }

  const formatTime = (iso) =>
  new Date(iso).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit'
  })

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })

  const fetchScheduleForDate = async (date) => {
  const formattedDate = date.replace(/-/g, '')
  const response = await fetch(
    `${API_BASE}/schedule/${selectedSport.sport}/${selectedSport.league}` +
    `?calendar=blacklist&dates=${formattedDate}`
  )

  if (!response.ok) throw new Error('Failed to fetch schedule')

  return response.json()
}


  const league = data?.leagues?.[0]
  const isFinal = (status) => {
  return status.state === 'post' || status.description.toLowerCase().includes('final')
}


  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Schedule</h2>

      {/* Sport selector */}
      <select
        value={selectedIndex}
        onChange={(e) => setSelectedIndex(Number(e.target.value))}
        className="mb-4 p-2 border rounded"
      >
        {sports.map((s, index) => (
          <option key={index} value={index}>
            {s.label}
          </option>
        ))}
      </select>

      {/* League Header */}
      {league && (
        <div className="mb-6 bg-white p-4 rounded shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            {league.logos?.[0] && (
              <img
                src={league.logos[0].href}
                alt={league.name}
                className="w-12 h-12"
              />
            )}
            <div>
              <h3 className="text-2xl font-bold">{league.abbreviation} Schedule</h3>
              <p className="text-sm text-gray-600">
                {league.season.displayName}
              </p>
            </div>
          </div>

          {/* Date controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => shiftDate(-1)}
              className="px-2 py-1 border rounded"
            >
              &lt;
            </button>

            <input
              type="date"
              value={selectedDate}
              min={league.calendarStartDate?.slice(0, 10)}
              max={league.calendarEndDate?.slice(0, 10)}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border rounded px-2 py-1"
            />

            <button
              onClick={() => shiftDate(1)}
              className="px-2 py-1 border rounded"
            >
              &gt;
            </button>
          </div>
        </div>
      )}

      {loading && <p className="text-blue-500">Loading…</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      {/* Games */}
      {data?.events?.map(event => {
  const competition = event.competitions[0]
  const home = competition.competitors.find(c => c.homeAway === 'home')
  const away = competition.competitors.find(c => c.homeAway === 'away')
  const status = competition.status.type

  const final = isFinal(status)

  return (
    <Link
      key={event.id}
      to={`/game/${selectedSport.sport}/${selectedSport.league}/${event.id}`}
      className="bg-white p-4 rounded shadow hover:bg-gray-50 transition block"
    >
      {/* Date + Status */}
      <div className="flex justify-between text-sm text-gray-600 mb-2">
        {/* <span>{formatDate(event.date)}</span> */}
        {status.description !== "Scheduled" && (<span className="font-medium">{status.description}</span>)}
      </div>

      {/* Teams */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* Away */}
        <div className="flex items-center gap-3">
          <img
            src={away.team.logo}
            alt={away.team.displayName}
            className="w-8 h-8"
          />
          <div>
            <div className="font-medium">{away.team.displayName}</div>
            {final && <div className="text-lg font-bold">{away.score}</div>}
            <div className="text-xs text-gray-500">
              {away.records?.[0]?.summary}
            </div>
          </div>
        </div>

        <div className="text-center font-semibold text-gray-700">
          {formatTime(event.date)}
        </div>

        {/* Home */}
        <div className="flex items-center gap-3 justify-end text-right">
          <div>
            <div className="font-medium">{home.team.displayName}</div>
            {final && <div className="text-lg font-bold">{home.score}</div>}
            <div className="text-xs text-gray-500">
              {home.records?.[0]?.summary}
            </div>
          </div>
          <img
            src={home.team.logo}
            alt={home.team.displayName}
            className="w-8 h-8"
          />
        </div>
      </div>

      {/* Meta info */}
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600">
        <span>
          📍 {competition.venue.fullName}, {competition.venue.address.city}
        </span>

        {competition.broadcast && (
          <span>📺 {competition.broadcast}</span>
        )}

        {competition.odds?.[0] && (
          <span>
            📊 {competition.odds[0].details} · O/U {competition.odds[0].overUnder}
          </span>
        )}
      </div>
    </Link>
  )
})}


      {data?.events?.length === 0 && !loading && (
        <p className="text-gray-500">No games scheduled for this date.</p>
      )}
    </div>
  )
}

export default Schedule
