import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import FormField from '../components/FormField.jsx'
import useForm from '../hooks/useForm.js'
import usePageTitle from '../hooks/usePageTitle.js'
import { validateForgotPassword } from '../utils/validators.js'
import { fakeRequest } from '../utils/fakeRequest.js'

export default function ForgotPassword() {
  usePageTitle('Forgot password')
  const { values, errors, status, handleChange, handleSubmit } = useForm({
    initialValues: { email: '' },
    validate: validateForgotPassword,
    onSubmit: () => fakeRequest(), // TODO: call the real reset password API
  })

  return (
    <section aria-labelledby="forgot-title">
      <h1 id="forgot-title" tabIndex={-1}>Forgot password</h1>
      <p className="lead">
        Enter your email and we will send you a link to choose a new password.
      </p>

      {status === 'success' ? (
        <div className="success" role="status">
          <span className="success-title">Check your email</span>
          If an account exists for {values.email.trim()}, a reset link is on its way.
          Look in your spam folder if it does not arrive in a few minutes.
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <FormField
            id="email" label="Email *" type="email" autoComplete="email"
            placeholder="name@email.com"
            value={values.email} onChange={handleChange} error={errors.email}
          />
          <Button type="submit" loading={status === 'loading'}>Send reset link</Button>
        </form>
      )}

      <p className="switch-text">
        <Link className="text-link" to="/login">Back to Login</Link>
      </p>
    </section>
  )
}
