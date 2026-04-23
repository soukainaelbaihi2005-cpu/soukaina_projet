import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getEventById, deleteEvent } from '../api/eventApi'

function formatDateTime(dateStr) {
  if (!dateStr) return 'Non définie'
  const d = Array.isArray(dateStr)
    ? new Date(dateStr[0], dateStr[1]-1, dateStr[2], dateStr[3]||0, dateStr[4]||0)
    : new Date(dateStr)
  return d.toLocaleDateString('fr-FR', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

function EventDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    getEventById(id)
      .then(setEvent)
      .catch(() => setError("Événement introuvable."))
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Supprimer définitivement cet événement ?')) return
    setDeleting(true)
    try {
      await deleteEvent(id)
      navigate('/')
    } catch {
      setError("Erreur lors de la suppression.")
      setDeleting(false)
    }
  }

  if (loading) return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p style={{ color: 'var(--gray-600)' }}>Chargement...</p>
    </div>
  )

  if (error) return (
    <div className="page-container">
      <div className="alert alert-error">{error}</div>
      <Link to="/" className="btn btn-outline">← Retour à l'accueil</Link>
    </div>
  )

  if (!event) return null

  return (
    <div className="page-container">
      <Link to="/" className="detail-back">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5"/><path d="m12 5-7 7 7 7"/></svg>
        Retour aux événements
      </Link>

      <div className="detail-card">
        {event.image ? (
          <img src={event.image} alt={event.titre} className="detail-image" onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }} />
        ) : null}
        <div className="detail-image-placeholder" style={{ display: event.image ? 'none' : 'flex' }}>
          📅
        </div>

        <div className="detail-body">
          <h1 className="detail-title">{event.titre}</h1>

          <div className="detail-meta-grid">
            <div className="detail-meta-item">
              <div className="detail-meta-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </div>
              <div className="detail-meta-text">
                <label>Date & Heure</label>
                <span>{formatDateTime(event.date)}</span>
              </div>
            </div>

            <div className="detail-meta-item">
              <div className="detail-meta-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div className="detail-meta-text">
                <label>Lieu</label>
                <span>{event.lieu || 'Non défini'}</span>
              </div>
            </div>

            <div className="detail-meta-item">
              <div className="detail-meta-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <div className="detail-meta-text">
                <label>Organisateur</label>
                <span>{event.organisateur || 'Non défini'}</span>
              </div>
            </div>
          </div>

          {event.description && (
            <div className="detail-description-section">
              <h3>À propos de cet événement</h3>
              <p>{event.description}</p>
            </div>
          )}

          <div className="form-actions" style={{ marginTop: 32 }}>
            <Link to={`/edit/${event.id}`} className="btn btn-primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              Modifier
            </Link>
            <button onClick={handleDelete} className="btn btn-danger" disabled={deleting}>
              {deleting ? 'Suppression...' : (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                  Supprimer
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventDetailPage
