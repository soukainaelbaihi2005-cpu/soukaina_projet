import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getAllEvents, deleteEvent } from '../api/eventApi'

function formatDate(dateStr) {
  if (!dateStr) return '—'
  const d = Array.isArray(dateStr)
    ? new Date(dateStr[0], dateStr[1]-1, dateStr[2])
    : new Date(dateStr)
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
}

function ManagePage() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  const fetchEvents = () => {
    setLoading(true)
    getAllEvents()
      .then(setEvents)
      .catch(() => setError('Impossible de charger les événements.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchEvents() }, [])

  const handleDelete = async (id, titre) => {
    if (!window.confirm(`Supprimer l'événement "${titre}" ?`)) return
    setDeletingId(id)
    try {
      await deleteEvent(id)
      setEvents(prev => prev.filter(e => e.id !== id))
    } catch {
      setError("Erreur lors de la suppression.")
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="page-container">
      <div className="page-header" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
        <div>
          <h2>Gestion des événements</h2>
          <p>Consultez, modifiez ou supprimez les événements existants.</p>
        </div>
        <Link to="/add" className="btn btn-orange">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Ajouter
        </Link>
      </div>

      {error && (
        <div className="alert alert-error">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {error}
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p style={{ color:'var(--gray-600)' }}>Chargement...</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <div className="table-header">
            <h3>Liste des événements</h3>
            <span className="table-count">{events.length}</span>
          </div>

          {events.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>Aucun événement</h3>
              <p>Ajoutez votre premier événement pour commencer.</p>
            </div>
          ) : (
            <div style={{ overflowX:'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Titre</th>
                    <th>Date</th>
                    <th>Lieu</th>
                    <th>Organisateur</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((event, idx) => (
                    <tr key={event.id}>
                      <td style={{ color:'var(--gray-400)', fontWeight:500 }}>{idx + 1}</td>
                      <td>
                        <Link to={`/events/${event.id}`} style={{ color:'var(--blue-dark)', fontWeight:600, textDecoration:'none' }}>
                          {event.titre}
                        </Link>
                      </td>
                      <td>{formatDate(event.date)}</td>
                      <td>{event.lieu || '—'}</td>
                      <td>{event.organisateur || '—'}</td>
                      <td>
                        <div className="table-actions">
                          <Link to={`/edit/${event.id}`} className="btn btn-primary btn-sm">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                            Modifier
                          </Link>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(event.id, event.titre)}
                            disabled={deletingId === event.id}
                          >
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                            {deletingId === event.id ? '...' : 'Supprimer'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ManagePage
