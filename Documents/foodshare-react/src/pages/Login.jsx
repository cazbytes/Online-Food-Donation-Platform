import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import FormField from '../components/FormField.jsx'
import useForm from '../hooks/useForm.js'
import usePageTitle from '../hooks/usePageTitle.js'
import { validateLogin } from '../utils/validators.js'
import { fakeRequest } from '../utils/fakeRequest.js'

export default function Login() {
  usePageTitle('Login')
  const { values, errors, status, handleChange, handleSubmit } = useForm({
    initialValues: { email: '', password: '' },
    validate: validateLogin,
    onSubmit: () => fakeRequest(), // TODO: call the real login API
  })

  return (
    <section aria-labelledby="login-title">
      <h1 id="login-title" tabIndex={-1}>Login</h1>
      <p className="lead">Welcome back. Find food to collect or manage your donations.</p>

      {status === 'success' ? (
        <div className="success" role="status">
          <span className="success-title">You are logged in</span>
          Taking you to the Donations Feed…
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <FormField
            id="email" label="Email *" type="email" autoComplete="email"
            placeholder="name@email.com"
            value={values.email} onChange={handleChange} error={errors.email}
          />
          <FormField
            id="password" label="Password *" type="password" autoComplete="current-password"
            value={values.password} onChange={handleChange} error={errors.password}
          />
          <div className="form-links">
            <Link className="text-link" to="/forgot-password">Forgot password?</Link>
          </div>
          <Button type="submit" loading={status === 'loading'}>Login</Button>
        </form>
      )}

      <p className="switch-text">
        Don’t have an account? <Link className="text-link" to="/signup">Sign Up</Link>
      </p>
    </section>
  )
}
