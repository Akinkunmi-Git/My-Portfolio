// Temporary content for windows whose design hasn't been provided yet.
export default function Placeholder({ title }) {
  return (
    <div style={{ padding: 'calc(57 * var(--u)) var(--cs-gutter)', textAlign: 'center' }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'calc(68 * var(--u))', fontWeight: 500, lineHeight: 1.1 }}>
        {title}
      </h2>
      <p style={{ marginTop: 'calc(24 * var(--u))', fontSize: 'max(14px, calc(18 * var(--u)))', color: 'var(--cs-body)' }}>
        This window’s design hasn’t been added yet.
      </p>
    </div>
  )
}
