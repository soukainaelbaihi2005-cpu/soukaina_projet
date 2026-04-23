import { useState, useEffect } from 'react'
import EventCard from '../components/EventCard'
import { getAllEvents } from '../api/eventApi'

function HomePage() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getAllEvents()
      .then(setEvents)
      .catch(() => setError('Impossible de charger les événements. Vérifiez que le serveur backend est démarré sur le port 8080.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <div className="hero">
        <h1>Événements du CRI Laâyoune</h1>
        <p>Découvrez les événements, forums et rencontres organisés par le Centre Régional d'Investissement de Laâyoune.</p>
      </div>

      <div className="page-container">
        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p style={{ color: 'var(--gray-600)' }}>Chargement des événements...</p>
          </div>
        )}

        {error && (
          <div className="alert alert-error">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {error}
          </div>
        )}

        {!loading && !error && events.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>Aucun événement pour le moment</h3>
            <p>Commencez par ajouter votre premier événement.</p>
          </div>
        )}

        {!loading && !error && events.length > 0 && (
          <>
            <div className="page-header">
              <h2>Tous les événements</h2>
              <p>{events.length} événement{events.length > 1 ? 's' : ''} disponible{events.length > 1 ? 's' : ''}</p>
            </div>
            <div className="events-grid">
              {events.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default HomePage
