import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import EventForm from '../components/EventForm'
import { getEventById, updateEvent } from '../api/eventApi'

function EditEventPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getEventById(id)
      .then(setEvent)
      .catch(() => setError("Événement introuvable."))
      .finally(() => setLoading(false))
  }, [id])

  const handleSubmit = async (data) => {
    setSaving(true)
    setError('')
    try {
      await updateEvent(id, data)
      navigate(`/events/${id}`)
    } catch {
      setError("Erreur lors de la mise à jour. Vérifiez que le backend est démarré.")
      setSaving(false)
    }
  }

  if (loading) return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p style={{ color:'var(--gray-600)' }}>Chargement...</p>
    </div>
  )

  if (error && !event) return (
    <div className="page-container">
      <div className="alert alert-error">{error}</div>
    </div>
  )

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Modifier l'événement</h2>
        <p>Modifiez les informations de : <strong>{event?.titre}</strong></p>
      </div>

      {error && (
        <div className="alert alert-error">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {error}
        </div>
      )}

      <div className="form-card">
        {event && (
          <EventForm
            initialData={event}
            onSubmit={handleSubmit}
            submitLabel="Enregistrer les modifications"
            loading={saving}
          />
        )}
      </div>
    </div>
  )
}

export default EditEventPage
