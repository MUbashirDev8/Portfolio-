import Link from 'next/link'

export default function NotFound() {
  return (
    <section style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', textAlign: 'center',
      padding: '2rem', position: 'relative', zIndex: 1,
    }}>
      <div>
        <div style={{
          fontFamily: 'Syne, sans-serif', fontSize: '8rem', fontWeight: 800,
          lineHeight: 1, letterSpacing: '-0.05em',
          background: 'linear-gradient(135deg, #3ecfcf, #7c5cbf)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          404
        </div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.8rem', fontWeight: 700, margin: '1rem 0 0.5rem' }}>
          Page Not Found
        </h2>
        <p style={{ color: 'rgba(240,238,255,0.45)', marginBottom: '2.5rem' }}>
          Yeh page exist nahi karta. Wapas ghar chalte hain!
        </p>
        <Link href="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '0.85rem 2rem', borderRadius: '100px',
          background: 'linear-gradient(135deg, #3ecfcf, #7c5cbf)',
          color: '#050508', fontWeight: 600, fontSize: '0.9rem',
          textDecoration: 'none', fontFamily: 'Space Grotesk, sans-serif',
        }}>
          ← Back to Home
        </Link>
      </div>
    </section>
  )
}
