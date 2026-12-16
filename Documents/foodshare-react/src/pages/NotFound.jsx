import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <section aria-labelledby="notfound-title">
      <p className="error-code" aria-hidden="true">404</p>
      <span className="badge">Not found</span>
      <h1 id="notfound-title" tabIndex={-1}>Page not found</h1>
      <p className="lead">
        This page does not exist or has moved. Check the link, or go back to the start.
      </p>
      <Link className="button" to="/login">Go to Login</Link>
    </section>
  )
}
