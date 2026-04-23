import { useState } from 'react'
import { Link } from 'react-router-dom'

function toInputDatetime(isoOrArr) {
  if (!isoOrArr) return ''
  if (Array.isArray(isoOrArr)) {
    const [y, mo, d, h = 0, mi = 0] = isoOrArr
    return `${y}-${String(mo).padStart(2,'0')}-${String(d).padStart(2,'0')}T${String(h).padStart(2,'0')}:${String(mi).padStart(2,'0')}`
  }
  return isoOrArr.slice(0, 16)
}

function EventForm({ initialData = {}, onSubmit, submitLabel = 'Enregistrer', loading = false }) {
  const [form, setForm] = useState({
    titre: initialData.titre || '',
    description: initialData.description || '',
    date: toInputDatetime(initialData.date),
    lieu: initialData.lieu || '',
    image: initialData.image || '',
    organisateur: initialData.organisateur || '',
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.titre.trim()) {
      setError('Le titre est obligatoire.')
      return
    }
    setError('')
    onSubmit({ ...form, date: form.date || null })
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div className="alert alert-error">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {error}
        </div>
      )}

      <div className="form-grid">
        <div className="form-group full-width">
          <label>Titre <span className="required">*</span></label>
          <input
            type="text"
            name="titre"
            value={form.titre}
            onChange={handleChange}
            placeholder="Ex : Forum d'Investissement Régional 2024"
            required
          />
        </div>

        <div className="form-group">
          <label>Date et heure</label>
          <input
            type="datetime-local"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Lieu</label>
          <input
            type="text"
            name="lieu"
            value={form.lieu}
            onChange={handleChange}
            placeholder="Ex : Salle de conférence CRI Laâyoune"
          />
        </div>

        <div className="form-group">
          <label>Organisateur</label>
          <input
            type="text"
            name="organisateur"
            value={form.organisateur}
            onChange={handleChange}
            placeholder="Ex : CRI Laâyoune"
          />
        </div>

        <div className="form-group">
          <label>URL de l'image</label>
          <input
            type="url"
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="https://exemple.com/image.jpg"
          />
        </div>

        <div className="form-group full-width">
          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Décrivez l'événement en détail..."
            rows={5}
          />
        </div>
      </div>

      <div className="form-actions">
        <Link to="/" className="btn btn-outline">Annuler</Link>
        <button type="submit" className="btn btn-orange" disabled={loading}>
          {loading ? (
            <>
              <span className="spinner" style={{ width:18, height:18, borderWidth:2 }}></span>
              Enregistrement...
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              {submitLabel}
            </>
          )}
        </button>
      </div>
    </form>
  )
}

export default EventForm
