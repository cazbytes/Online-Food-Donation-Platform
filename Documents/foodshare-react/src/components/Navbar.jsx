import { Link, NavLink } from 'react-router-dom'
import useTheme from '../hooks/useTheme.js'

export default function Navbar() {
  const { toggleTheme } = useTheme()

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main">
        <Link className="brand" to="/login">FoodShare</Link>
        <div className="nav-links">
          <NavLink className="nav-link" to="/login">Login</NavLink>
          <NavLink className="nav-link" to="/signup">Sign Up</NavLink>
          <button className="theme-toggle" type="button" onClick={toggleTheme}>Theme</button>
        </div>
      </nav>
    </header>
  )
}
