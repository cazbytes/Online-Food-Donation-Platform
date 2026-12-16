import { useState } from 'react'

export default function FormField({ id, label, type = 'text', error, hint, ...rest }) {
  const [shown, setShown] = useState(false)
  const isPassword = type === 'password'
  const describedBy =
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined

  const input = (
    <input
      className="input"
      id={id}
      name={id}
      type={isPassword && shown ? 'text' : type}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={describedBy}
      {...rest}
    />
  )

  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>{label}</label>
      {isPassword ? (
        <div className="input-wrap">
          {input}
          <button className="reveal" type="button" onClick={() => setShown((s) => !s)}>
            {shown ? 'Hide' : 'Show'}
          </button>
        </div>
      ) : (
        input
      )}
      {hint && <p className="hint" id={`${id}-hint`}>{hint}</p>}
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}
