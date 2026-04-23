import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-brand">
          <img
            src="/assets/cri%20logo.png"
            alt="Logo CRI Laâyoune"
            className="navbar-logo-img"
            onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
          />
          {/* Fallback texte si l'image est absente */}
          <div className="navbar-logo" style={{ display: 'none' }}>CRI</div>
        </NavLink>

        <ul className="navbar-links">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              Accueil
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/manage"
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              Gérer les événements
            </NavLink>
          </li>
          <li>
            <NavLink to="/add" className="btn-add">
              + Ajouter
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
