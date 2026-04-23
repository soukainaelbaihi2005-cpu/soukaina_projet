import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import EventDetailPage from './pages/EventDetailPage'
import AddEventPage from './pages/AddEventPage'
import ManagePage from './pages/ManagePage'
import EditEventPage from './pages/EditEventPage'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events/:id" element={<EventDetailPage />} />
          <Route path="/add" element={<AddEventPage />} />
          <Route path="/manage" element={<ManagePage />} />
          <Route path="/edit/:id" element={<EditEventPage />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>© 2024 Centre Régional d'Investissement – Laâyoune. Tous droits réservés.</p>
      </footer>
    </div>
  )
}

export default App
