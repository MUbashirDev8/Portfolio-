const experiences = [
  {
    role: 'Web Developer',
    company: 'Sigma Empire',
    location: 'Shahrah-e-Faisal Business Avenue, Karachi (USA-Based)',
    date: 'Present',
    accent: '#3ecfcf',
    points: [
      'Designed and developed 50+ website UIs using WordPress, Salient Theme, WPBakery, and Elementor',
      'Built reusable component libraries to streamline design-to-launch workflows and reduce turnaround time',
      'Optimized website performance and ensured full cross-browser compatibility across all delivered projects',
      'Collaborated with international clients to translate business requirements into brand-aligned web solutions',
    ],
  },
  {
    role: 'Web Developer',
    company: 'Ace Inception Pvt Ltd',
    location: 'Defence Phase 6, Karachi',
    date: 'Nov 2025 – Dec 2025',
    accent: '#7c5cbf',
    points: [
      'Delivered WordPress and Shopify projects for clients in Saudi Arabia, UAE, and USA',
      'Configured Shopify stores including theme customization, product catalogue, and payment gateway integration',
      'Developed responsive WordPress sites using Salient Theme and Elementor aligned to client brand guidelines',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Nweb Solution Software Company',
    location: 'Karachi',
    date: 'Jan 2024 – Dec 2024',
    accent: '#f5a623',
    points: [
      'Designed and implemented new features across multiple CMS websites, improving overall site usability',
      'Established scalable website architecture to ensure high performance and availability',
      'Managed all technical CMS aspects including custom WordPress theme and plugin development',
      'Converted responsive design mockups into fully functional WordPress themes and plugins',
    ],
  },
]

export default function ExperiencePage() {
  return (
    <section style={{ minHeight: '100vh', padding: '9rem 2rem 6rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '5rem' }}>
          <div className="section-tag">Experience</div>
          <h1 style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 800,
            letterSpacing: '-0.03em', lineHeight: 1.1,
          }}>
            Where I&apos;ve <span className="gradient-text">worked</span>
          </h1>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0, width: '1px',
            background: 'linear-gradient(to bottom, #3ecfcf, #7c5cbf, transparent)',
          }} />

          {experiences.map((exp, i) => (
            <div key={exp.company} style={{ position: 'relative', paddingLeft: '2.5rem', marginBottom: '3.5rem' }}>
              {/* Dot */}
              <div style={{
                position: 'absolute', left: '-2.7rem', top: '6px',
                width: '12px', height: '12px', borderRadius: '50%',
                background: exp.accent,
                boxShadow: `0 0 15px ${exp.accent}`,
                border: '2px solid #050508',
              }} />

              {/* Card */}
              <div style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '20px', padding: '2rem',
                backdropFilter: 'blur(10px)',
                transition: 'border-color 0.3s',
                animationDelay: `${i * 0.12}s`,
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${exp.accent}40` }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.4rem' }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.25rem', fontWeight: 700 }}>{exp.role}</div>
                  <span style={{
                    fontSize: '0.78rem', color: exp.accent,
                    background: `${exp.accent}18`,
                    border: `1px solid ${exp.accent}40`,
                    borderRadius: '100px', padding: '3px 12px',
                  }}>{exp.date}</span>
                </div>

                <div style={{ color: exp.accent, fontSize: '0.92rem', marginBottom: '0.3rem' }}>{exp.company}</div>
                <div style={{ color: 'rgba(240,238,255,0.35)', fontSize: '0.8rem', marginBottom: '1.2rem' }}>
                  📍 {exp.location}
                </div>

                <ul style={{ listStyle: 'none' }}>
                  {exp.points.map(point => (
                    <li key={point} style={{
                      color: 'rgba(240,238,255,0.55)', fontSize: '0.9rem', lineHeight: 1.7,
                      padding: '4px 0 4px 1.2rem', position: 'relative',
                    }}>
                      <span style={{
                        position: 'absolute', left: 0, top: '6px',
                        color: exp.accent, fontSize: '0.7rem',
                      }}>▸</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Reference */}
        <div style={{
          marginTop: '3rem',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '16px', padding: '1.5rem',
        }}>
          <div style={{ color: '#3ecfcf', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Reference</div>
          <div style={{ fontSize: '0.9rem' }}>Nweb Solution Software Company</div>
          <div style={{ color: 'rgba(240,238,255,0.4)', fontSize: '0.85rem', marginTop: '4px' }}>
            Director: <a href="mailto:bilal@nwebsolution.net" style={{ color: '#3ecfcf', textDecoration: 'none' }}>bilal@nwebsolution.net</a>
          </div>
        </div>
      </div>
    </section>
  )
}
