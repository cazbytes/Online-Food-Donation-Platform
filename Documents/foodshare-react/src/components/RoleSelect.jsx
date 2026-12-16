const ROLES = ['Donor', 'Beneficiary']

export default function RoleSelect({ value, onChange, error }) {
  return (
    <fieldset className="field" aria-describedby={error ? 'role-error' : undefined}>
      <legend className="field-label">I am a… *</legend>
      <div className="role-group">
        {ROLES.map((role) => {
          const id = `role-${role.toLowerCase()}`
          return (
            <div key={role}>
              <input
                className="role-input"
                type="radio"
                id={id}
                name="role"
                value={role}
                checked={value === role}
                onChange={onChange}
              />
              <label className="role-option" htmlFor={id}>{role}</label>
            </div>
          )
        })}
      </div>
      {error && <p className="field-error" id="role-error">{error}</p>}
    </fieldset>
  )
}
