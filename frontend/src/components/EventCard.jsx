import { Link } from 'react-router-dom'

function formatDate(dateStr) {
  if (!dateStr) return 'Date non définie'
  const d = new Date(dateStr)
  return d.toLocaleDateString('fr-FR', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })
}

function EventCard({ event }) {
  return (
    <div className="event-card">
      {event.image ? (
        <img src={event.image} alt={event.titre} className="event-card-image" onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }} />
      ) : null}
      <div className="event-card-image-placeholder" style={{ display: event.image ? 'none' : 'flex' }}>
        📅
      </div>

      <div className="event-card-body">
        <span className="event-card-badge">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Événement
        </span>

        <h3 className="event-card-title">{event.titre}</h3>

        <div className="event-card-meta">
          <div className="event-card-meta-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            <span>{formatDate(event.date)}</span>
          </div>
          {event.lieu && (
            <div className="event-card-meta-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>{event.lieu}</span>
            </div>
          )}
          {event.organisateur && (
            <div className="event-card-meta-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span>{event.organisateur}</span>
            </div>
          )}
        </div>

        <Link to={`/events/${event.id}`} className="btn btn-primary">
          Voir les détails
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </Link>
      </div>
    </div>
  )
}

export default EventCard
