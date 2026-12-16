import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import FormField from '../components/FormField.jsx'
import RoleSelect from '../components/RoleSelect.jsx'
import useForm from '../hooks/useForm.js'
import usePageTitle from '../hooks/usePageTitle.js'
import { validateSignUp } from '../utils/validators.js'
import { fakeRequest } from '../utils/fakeRequest.js'

export default function SignUp() {
  usePageTitle('Sign Up')
  const { values, errors, status, handleChange, handleSubmit } = useForm({
    initialValues: { name: '', email: '', password: '', role: '' },
    validate: validateSignUp,
    onSubmit: () => fakeRequest(), // TODO: call the real sign up API
  })

  return (
    <section aria-labelledby="signup-title">
      <h1 id="signup-title" tabIndex={-1}>Sign Up</h1>
      <p className="lead">Create an account to donate or collect surplus food.</p>

      {status === 'success' ? (
        <div className="success" role="status">
          <span className="success-title">Account created</span>
          Welcome, {values.name.trim()}. Your {values.role} account is ready.
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <FormField
            id="name" label="Full name *" autoComplete="name" placeholder="Your name"
            value={values.name} onChange={handleChange} error={errors.name}
          />
          <FormField
            id="email" label="Email *" type="email" autoComplete="email"
            placeholder="name@email.com"
            value={values.email} onChange={handleChange} error={errors.email}
          />
          <FormField
            id="password" label="Password *" type="password" autoComplete="new-password"
            placeholder="At least 8 characters" hint="Use at least 8 characters."
            value={values.password} onChange={handleChange} error={errors.password}
          />
          <RoleSelect value={values.role} onChange={handleChange} error={errors.role} />
          <Button type="submit" loading={status === 'loading'}>Create account</Button>
        </form>
      )}

      <p className="switch-text">
        Already have an account? <Link className="text-link" to="/login">Login</Link>
      </p>
    </section>
  )
}
