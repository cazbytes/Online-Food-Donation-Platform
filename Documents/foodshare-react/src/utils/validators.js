const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function emailError(email) {
  if (!email.trim()) return 'Enter your email.'
  if (!EMAIL_RE.test(email.trim())) return 'Enter a valid email address, like name@email.com.'
  return ''
}

// Each validator returns an object { fieldName: 'message' } (empty = valid).
// Keys are added in the same order as the fields on screen.

export function validateLogin({ email, password }) {
  const errors = {}
  if (emailError(email)) errors.email = emailError(email)
  if (!password) errors.password = 'Enter your password.'
  return errors
}

export function validateSignUp({ name, email, password, role }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Enter your full name.'
  if (emailError(email)) errors.email = emailError(email)
  if (!password) errors.password = 'Enter a password.'
  else if (password.length < 8) errors.password = 'Password must be at least 8 characters.'
  if (!role) errors.role = 'Choose Donor or Beneficiary.'
  return errors
}

export function validateForgotPassword({ email }) {
  const errors = {}
  if (emailError(email)) errors.email = emailError(email)
  return errors
}
