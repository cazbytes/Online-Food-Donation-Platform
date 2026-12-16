export default function Button({ children, type = 'button', loading = false, ...rest }) {
  return (
    <button className="button" type={type} disabled={loading} {...rest}>
      {loading ? 'Please wait…' : children}
    </button>
  )
}
