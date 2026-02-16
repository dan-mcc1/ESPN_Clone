// // import { useState, useEffect } from 'react'
// // import { useParams } from 'react-router-dom'

// // const API_BASE = 'http://localhost:8000/api'

// // function TeamDetail() {
// //   const { sport, league, teamId } = useParams()
// //   const [data, setData] = useState(null)
// //   const [loading, setLoading] = useState(false)
// //   const [error, setError] = useState(null)

// //   useEffect(() => {
// //     fetchTeamDetails()
// //   }, [sport, league, teamId])

// //   const fetchTeamDetails = async () => {
// //     setLoading(true)
// //     setError(null)
// //     try {
// //       const response = await fetch(`${API_BASE}/team/${sport}/${league}/${teamId}`)
// //       if (!response.ok) throw new Error('Failed to fetch data')
// //       const result = await response.json()
// //       setData(result)
// //     } catch (err) {
// //       setError(err.message)
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   if (loading) return <p className="text-blue-500">Loading...</p>
// //   if (error) return <p className="text-red-500">Error: {error}</p>
// //   if (!data) return <p>No data</p>

// //   const team = data.team

// //   return (
// //     <div>
// //       <div className="bg-white p-6 rounded shadow">
// //         <div className="flex items-center mb-4">
// //           <img src={team.logos[0].href} alt={team.displayName} className="w-24 h-24 mr-4" />
// //           <div>
// //             <h1 className="text-4xl font-bold">{team.displayName}</h1>
// //             <p className="text-gray-600">{team.location} {team.name}</p>
// //             <p className="text-gray-600">Abbreviation: {team.abbreviation}</p>
// //           </div>
// //         </div>
// //         {data.record && (
// //           <div className="mb-6">
// //             <h2 className="text-2xl font-semibold mb-2">Record</h2>
// //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
// //               {data.record.items.map((item, index) => (
// //                 <div key={index} className="bg-gray-50 p-3 rounded">
// //                   <p className="font-medium">{item.description}</p>
// //                   <p className="text-lg font-bold">{item.summary}</p>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         )}
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //           <div>
// //             <h2 className="text-2xl font-semibold mb-2">Team Info</h2>
// //             <p><strong>Color:</strong> #{team.color}</p>
// //             <p><strong>Alternate Color:</strong> #{team.alternateColor}</p>
// //             <p><strong>Active:</strong> {team.isActive ? 'Yes' : 'No'}</p>
// //           </div>
// //           <div>
// //             <h2 className="text-2xl font-semibold mb-2">Recent News</h2>
// //             {data.articles?.slice(0, 5).map(article => (
// //               <div key={article.id} className="mb-2">
// //                 <a href={article.links.web.href} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
// //                   {article.headline}
// //                 </a>
// //               </div>
// //             )) || <p>No recent news</p>}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // export default TeamDetail

// import { useState, useEffect } from 'react'
// import { useParams } from 'react-router-dom'

// const API_BASE = 'http://localhost:8000/api'

// function TeamDetail() {
//   const { sport, league, teamId } = useParams()
//   const [data, setData] = useState(null)
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState(null)

//   useEffect(() => {
//     fetchTeamDetails()
//   }, [sport, league, teamId])

//   const fetchTeamDetails = async () => {
//     setLoading(true)
//     setError(null)
//     try {
//       const response = await fetch(`${API_BASE}/team/${sport}/${league}/${teamId}`)
//       if (!response.ok) throw new Error('Failed to fetch data')
//       const result = await response.json()
//       setData(result)
//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading) return <p className="text-blue-500">Loading...</p>
//   if (error) return <p className="text-red-500">Error: {error}</p>
//   if (!data) return <p>No data</p>

//   const team = data.team

//   return (
//     <div className="bg-white p-6 rounded shadow space-y-6">

//       {/* Team Header */}
//       <div className="flex items-center mb-4">
//         <img src={team.logos[0]?.href} alt={team.displayName} className="w-24 h-24 mr-4" />
//         <div>
//           <h1 className="text-4xl font-bold">{team.displayName}</h1>
//           <p className="text-gray-600">{team.location} {team.name}</p>
//           <p className="text-gray-600">Abbreviation: {team.abbreviation}</p>
//         </div>
//       </div>

//       {/* Record */}
//       {data.record && (
//         <div className="mb-6">
//           <h2 className="text-2xl font-semibold mb-2">Record</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {data.record.items.map((item, idx) => (
//               <div key={idx} className="bg-gray-50 p-3 rounded">
//                 <p className="font-medium">{item.description}</p>
//                 <p className="text-lg font-bold">{item.summary}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Team Info */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <div>
//           <h2 className="text-2xl font-semibold mb-2">Team Info</h2>
//           <p><strong>Color:</strong> #{team.color}</p>
//           <p><strong>Alternate Color:</strong> #{team.alternateColor}</p>
//           <p><strong>Active:</strong> {team.isActive ? 'Yes' : 'No'}</p>
//           <p><strong>Standing:</strong> {data.standingSummary}</p>
//           <p><strong>Venue:</strong> {team.franchise?.venue?.fullName}</p>
//         </div>

//         {/* Recent News */}
//         <div>
//           <h2 className="text-2xl font-semibold mb-2">Recent News</h2>
//           {data.articles?.length > 0 ? (
//             data.articles.slice(0, 5).map(article => (
//               <div key={article.id} className="mb-2">
//                 <a href={article.links.web.href} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
//                   {article.headline}
//                 </a>
//               </div>
//             ))
//           ) : (
//             <p>No recent news</p>
//           )}
//         </div>
//       </div>

//       {/* Broadcasts */}
//       {data.broadcasts?.length > 0 && (
//         <div className="mb-6">
//           <h2 className="text-2xl font-semibold mb-2">Broadcasts</h2>
//           <ul className="list-disc list-inside text-sm text-gray-700">
//             {data.broadcasts.map((bc, idx) => (
//               <li key={idx}>
//                 {bc.type?.shortName || 'Unknown'}: {bc.market?.type || 'National'} on {bc.media?.shortName || bc.station || 'N/A'}
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}

//       {/* Team Links */}
//       {team.links?.length > 0 && (
//         <div className="mb-6">
//           <h2 className="text-2xl font-semibold mb-2">Team Links</h2>
//           <ul className="list-disc list-inside text-sm text-gray-700">
//             {team.links.map((link, idx) => (
//               <li key={idx}>
//                 <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
//                   {link.text}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}

//       {/* Upcoming Game */}
//       {team.nextEvent?.length > 0 && (
//         <div className="mb-6">
//           <h2 className="text-2xl font-semibold mb-2">Next Game</h2>
//           {team.nextEvent.map((event, idx) => (
//             <div key={idx} className="bg-gray-50 p-3 rounded mb-2">
//               <p className="font-medium">{event.name}</p>
//               <p>{new Date(event.date).toLocaleString()}</p>
//               <p>Season: {event.season?.displayName} ({event.seasonType?.name})</p>
//               <a href={event.links?.find(l => l.rel.includes('summary'))?.href} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
//                 Game Details
//               </a>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }

// export default TeamDetail


import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

const API_BASE = 'http://localhost:8000/api'

function TeamDetail() {
  const { sport, league, teamId } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchTeamDetails()
  }, [sport, league, teamId])

  const fetchTeamDetails = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE}/team/${sport}/${league}/${teamId}`)
      if (!response.ok) throw new Error('Failed to fetch data')
      const result = await response.json()
      setData(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const formatStatValue = (stat) => {
  if (stat.name.toLowerCase().includes('percent')) {
    return `${(stat.value * 100).toFixed(2)}%`
  }
  return stat.value.toFixed(2)
}


  if (loading) return <p className="text-blue-500">Loading...</p>
  if (error) return <p className="text-red-500">Error: {error}</p>
  if (!data) return <p>No data</p>

  const team = data.team

  return (
    <div className="bg-white p-6 rounded shadow space-y-6">

      {/* Team Header */}
      <div className="flex items-center mb-4">
        <img src={team.logos[0]?.href} alt={team.displayName} className="w-24 h-24 mr-4" />
        <div>
          <h1 className="text-4xl font-bold">{team.displayName}</h1>
          <p className="text-gray-600">{team.location} {team.name}</p>
          <p className="text-gray-600">Abbreviation: {team.abbreviation}</p>
        </div>
      </div>

      {/* Standing Summary */}
      {team.standingSummary && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">Standing</h2>
          <p>{team.standingSummary}</p>
        </div>
      )}

      {/* Record & Stats */}
      {team.record?.items?.length > 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">Record & Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {team.record.items.map((record, idx) => (
              <div key={idx} className="bg-gray-50 p-3 rounded space-y-2">
                <p className="font-medium">{record.description}</p>
                <p className="text-lg font-bold">{record.summary}</p>
                {record.stats?.length > 0 && (
                  <div className="text-sm text-gray-700">
                    {record.stats.map((stat, sidx) => (
                      <p key={sidx}>
                        <strong>{stat.name}:</strong> {formatStatValue(stat)}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Team Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Team Info</h2>
          <p><strong>Venue:</strong> {team.franchise?.venue?.fullName}</p>
        </div>

      </div>

      {/* Broadcasts */}
      {team.broadcasts?.length > 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">Broadcasts</h2>
          <ul className="list-disc list-inside text-sm text-gray-700">
            {data.broadcasts.map((bc, idx) => (
              <li key={idx}>
                {bc.type?.shortName || 'Unknown'}: {bc.market?.type || 'National'} on {bc.media?.shortName || bc.station || 'N/A'}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Team Links */}
      {team.links?.length > 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">Team Links</h2>
          <ul className="list-disc list-inside text-sm text-gray-700">
            {team.links.map((link, idx) => (
              <li key={idx}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Upcoming Game */}
      {team.nextEvent?.length > 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">Next Game</h2>
          {team.nextEvent.map((event, idx) => (
            <div key={idx} className="bg-gray-50 p-3 rounded mb-2">
              <p className="font-medium">{event.name}</p>
              <p>{new Date(event.date).toLocaleString()}</p>
              <p>Season: {event.season?.displayName} ({event.seasonType?.name})</p>
              <a href={event.links?.find(l => l.rel.includes('summary'))?.href} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                Game Details
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TeamDetail
