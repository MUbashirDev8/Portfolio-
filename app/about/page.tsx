export default function AboutPage() {
  return (
    <section style={{ minHeight: '100vh', padding: '9rem 2rem 6rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>

          {/* Left: Text */}
          <div>
            <div className="section-tag">About Me</div>
            <h1 style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              fontWeight: 800, lineHeight: 1.1,
              letterSpacing: '-0.03em', marginBottom: '1.5rem',
            }}>
              Building the web,{' '}
              <span className="gradient-text">one pixel at a time.</span>
            </h1>

            <p style={{ color: 'rgba(240,238,255,0.55)', lineHeight: 1.9, fontSize: '1.02rem' }}>
              Results-driven CMS Web Developer with 2+ years of experience building high-performance
              websites for USA, UAE, and Saudi Arabia-based clients. Expert in Salient Theme, WPBakery,
              and Elementor with a proven track record of designing 50+ responsive, conversion-focused
              website UIs meeting modern performance standards.
            </p>
            <p style={{ color: 'rgba(240,238,255,0.55)', lineHeight: 1.9, fontSize: '1.02rem', marginTop: '1rem' }}>
              Currently pursuing Bachelor of Science in Computer Science (BSCS) at Ziauddin University,
              Karachi — blending academic knowledge with real-world industry experience across multiple
              international markets.
            </p>

            {/* Info grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem' }}>
              {[
                { label: 'Location', value: 'Karachi, Pakistan' },
                { label: 'Email', value: 'syedmubashiralih@gmail.com' },
                { label: 'Phone', value: '+92-349-2188113' },
                { label: 'Status', value: 'Available for hire ✓' },
              ].map(item => (
                <div key={item.label} style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '12px', padding: '1rem',
                }}>
                  <div style={{ color: '#3ecfcf', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>{item.label}</div>
                  <div style={{ fontSize: '0.88rem', color: '#f0eeff' }}>{item.value}</div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div style={{ marginTop: '2.5rem' }}>
              <div style={{ color: '#3ecfcf', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>Education</div>
              {[
                { degree: 'BSCS — Computer Science', school: 'Ziauddin University, Karachi', status: 'Ongoing' },
                { degree: 'Diploma in Software Engineering', school: 'Aptech Learning, Karachi', status: 'Completed' },
                { degree: 'Intermediate (Pre-Engineering)', school: 'Ziauddin University Board', status: 'Completed' },
              ].map(ed => (
                <div key={ed.degree} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                  padding: '0.8rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)',
                }}>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{ed.degree}</div>
                    <div style={{ fontSize: '0.8rem', color: 'rgba(240,238,255,0.4)', marginTop: '2px' }}>{ed.school}</div>
                  </div>
                  <span style={{
                    fontSize: '0.72rem', padding: '3px 10px',
                    background: ed.status === 'Ongoing' ? 'rgba(62,207,207,0.1)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${ed.status === 'Ongoing' ? 'rgba(62,207,207,0.3)' : 'rgba(255,255,255,0.08)'}`,
                    borderRadius: '100px',
                    color: ed.status === 'Ongoing' ? '#3ecfcf' : 'rgba(240,238,255,0.45)',
                    whiteSpace: 'nowrap',
                  }}>
                    {ed.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: '340px', height: '340px' }}>
              {/* Outer ring */}
              <div className="rotate-reverse" style={{
                position: 'absolute', inset: '-20px', borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.06)',
              }} />
              {/* Inner ring */}
              <div className="rotate-slow" style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                border: '1px solid transparent',
                background: 'linear-gradient(135deg, #3ecfcf, #7c5cbf) border-box',
                WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'destination-out',
              }} />
              {/* Avatar */}
              <div style={{
                position: 'absolute', inset: '10px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #7c5cbf 0%, #3ecfcf 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Syne, sans-serif', fontSize: '5rem', fontWeight: 800,
                color: '#050508',
                boxShadow: '0 0 60px rgba(62,207,207,0.2), 0 0 120px rgba(124,92,191,0.1)',
              }}>
                SMA
              </div>
              {/* Floating badges */}
              <div className="float-badge-1" style={{
                position: 'absolute', top: '20px', right: '-40px',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)', borderRadius: '12px',
                padding: '10px 14px', fontSize: '0.8rem', whiteSpace: 'nowrap',
              }}>
                ⚡ WordPress Expert
              </div>
              <div className="float-badge-2" style={{
                position: 'absolute', bottom: '20px', left: '-40px',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)', borderRadius: '12px',
                padding: '10px 14px', fontSize: '0.8rem', whiteSpace: 'nowrap',
              }}>
                🛒 Shopify Dev
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.5rem', marginTop: '5rem' }}>
          {[
            { num: '50+', label: 'Websites Delivered' },
            { num: '2+', label: 'Years Experience' },
            { num: '3', label: 'Countries Served' },
            { num: '3', label: 'CMS Platforms' },
          ].map(s => (
            <div key={s.label} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px', padding: '2rem', textAlign: 'center',
              backdropFilter: 'blur(10px)',
            }}>
              <div className="gradient-text-2" style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.5rem', fontWeight: 800 }}>{s.num}</div>
              <div style={{ color: 'rgba(240,238,255,0.45)', fontSize: '0.85rem', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
