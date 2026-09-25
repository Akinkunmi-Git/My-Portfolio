// Temporary content for windows whose design hasn't been provided yet.
export default function Placeholder({ title }) {
  return (
    <div style={{ padding: '57px var(--cs-gutter)', textAlign: 'center' }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 68px)', fontWeight: 500, lineHeight: 1.1 }}>
        {title}
      </h2>
      <p style={{ marginTop: 24, fontSize: 18, color: 'var(--cs-body)' }}>
        This window’s design hasn’t been added yet.
      </p>
    </div>
  )
}
