import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EventForm from '../components/EventForm'
import { createEvent } from '../api/eventApi'

function AddEventPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (data) => {
    setLoading(true)
    setError('')
    try {
      await createEvent(data)
      navigate('/')
    } catch {
      setError("Erreur lors de la création de l'événement. Vérifiez que le backend est démarré.")
      setLoading(false)
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Ajouter un événement</h2>
        <p>Remplissez le formulaire pour créer un nouvel événement au calendrier du CRI.</p>
      </div>

      {error && (
        <div className="alert alert-error">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {error}
        </div>
      )}

      <div className="form-card">
        <EventForm onSubmit={handleSubmit} submitLabel="Ajouter l'événement" loading={loading} />
      </div>
    </div>
  )
}

export default AddEventPage
