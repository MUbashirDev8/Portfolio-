export default function Loading() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      position: 'relative', zIndex: 1,
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: '48px', height: '48px', borderRadius: '50%',
          border: '2px solid rgba(255,255,255,0.08)',
          borderTop: '2px solid #3ecfcf',
          margin: '0 auto 1rem',
          animation: 'spin 0.8s linear infinite',
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <p style={{ color: 'rgba(240,238,255,0.35)', fontSize: '0.85rem' }}>Loading...</p>
      </div>
    </div>
  )
}
