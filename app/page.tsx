import Link from 'next/link'

export default function HomePage() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '8rem 2rem 4rem',
        position: 'relative', zIndex: 1,
      }}
    >
      <div style={{ maxWidth: '900px' }}>
        {/* Badge */}
        <div className="animate-fade-up" style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '6px 16px',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '100px',
          fontSize: '0.78rem', color: '#3ecfcf',
          letterSpacing: '0.08em', textTransform: 'uppercase',
          marginBottom: '2rem',
        }}>
          <span className="pulse-dot" style={{
            width: '6px', height: '6px',
            background: '#3ecfcf', borderRadius: '50%',
            display: 'inline-block',
          }} />
          Available for work
        </div>

        {/* Heading */}
        <h1 className="animate-fade-up-1" style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(3rem, 7vw, 6.5rem)',
          fontWeight: 800, lineHeight: 1.0,
          letterSpacing: '-0.04em',
        }}>
          Syed<br />
          <span className="gradient-text">Mubashir Ali</span>
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-up-2" style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          color: 'rgba(240,238,255,0.45)',
          margin: '1.5rem auto 2.5rem',
          lineHeight: 1.7, maxWidth: '620px',
        }}>
          CMS Web Developer specializing in WordPress, Shopify &amp; Squarespace —
          crafting high-performance, conversion-focused digital experiences for global clients.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up-3" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/contact" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '0.85rem 2rem', borderRadius: '100px',
            background: 'linear-gradient(135deg, #3ecfcf, #7c5cbf)',
            color: '#050508', fontWeight: 500, fontSize: '0.9rem',
            textDecoration: 'none', transition: 'all 0.3s',
            fontFamily: 'Space Grotesk, sans-serif',
          }}>
            Let&apos;s Connect →
          </Link>
          <Link href="/experience" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '0.85rem 2rem', borderRadius: '100px',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#f0eeff', fontWeight: 500, fontSize: '0.9rem',
            textDecoration: 'none', transition: 'all 0.3s',
            fontFamily: 'Space Grotesk, sans-serif',
          }}>
            View Work
          </Link>
        </div>

        {/* Quick stats */}
        <div className="animate-fade-up-4" style={{
          display: 'flex', gap: '3rem', justifyContent: 'center',
          marginTop: '5rem', flexWrap: 'wrap',
        }}>
          {[
            { num: '50+', label: 'Websites Delivered' },
            { num: '2+', label: 'Years Experience' },
            { num: '3', label: 'Countries Served' },
            { num: '3', label: 'CMS Platforms' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div className="gradient-text-2" style={{
                fontFamily: 'Syne, sans-serif', fontSize: '2.2rem', fontWeight: 800,
              }}>{s.num}</div>
              <div style={{ color: 'rgba(240,238,255,0.45)', fontSize: '0.82rem', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="animate-fade-up-4" style={{
          position: 'absolute', bottom: '3rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          color: 'rgba(240,238,255,0.3)', fontSize: '0.75rem',
          letterSpacing: '0.1em', textTransform: 'uppercase',
        }}>
          <span>Scroll</span>
          <div className="scroll-line-anim" style={{
            width: '1px', height: '50px',
            background: 'linear-gradient(to bottom, #3ecfcf, transparent)',
          }} />
        </div>
      </div>
    </section>
  )
}
