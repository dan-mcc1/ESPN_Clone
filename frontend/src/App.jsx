import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Scoreboard from './components/Scoreboard'
import News from './components/News'
import Teams from './components/Teams'
import Schedule from './components/Schedule'
import Athletes from './components/Athletes'
import Rankings from './components/Rankings'
import TeamDetail from './components/TeamDetail'
import GameDetail from './components/GameDetail'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-600 text-white p-4">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">ESPN Clone</h1>
            <ul className="flex space-x-4">
              <li><Link to="/scoreboard" className="hover:underline">Scoreboard</Link></li>
              <li><Link to="/news" className="hover:underline">News</Link></li>
              <li><Link to="/teams" className="hover:underline">Teams</Link></li>
              <li><Link to="/schedule" className="hover:underline">Schedule</Link></li>
              <li><Link to="/athletes" className="hover:underline">Athletes</Link></li>
              <li><Link to="/rankings" className="hover:underline">Rankings</Link></li>
            </ul>
          </div>
        </nav>
        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/scoreboard" element={<Scoreboard />} />
            <Route path="/news" element={<News />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/athletes" element={<Athletes />} />
            <Route path="/rankings" element={<Rankings />} />
            <Route path="/team/:sport/:league/:teamId" element={<TeamDetail />} />
            <Route path="/game/:sport/:league/:eventId" element={<GameDetail />} />
            <Route path="/" element={<Scoreboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
