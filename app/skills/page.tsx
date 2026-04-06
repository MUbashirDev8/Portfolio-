const skills = [
  {
    icon: '🌐', title: 'CMS Platforms', accent: '#3ecfcf',
    desc: 'Expert-level development across leading content management systems for global clients worldwide.',
    tags: ['WordPress', 'Shopify', 'Squarespace'],
    level: 95,
  },
  {
    icon: '🎨', title: 'WordPress Ecosystem', accent: '#7c5cbf',
    desc: 'Deep expertise in WordPress page builders, themes, and custom plugin development.',
    tags: ['Salient Theme', 'WPBakery', 'Elementor', 'Custom Plugins', 'Custom Themes'],
    level: 92,
  },
  {
    icon: '🛒', title: 'Shopify Development', accent: '#f5a623',
    desc: 'Full Shopify store setup from theme customization to payment gateway integration.',
    tags: ['Liquid Templating', 'Theme Dev', 'Storefront', 'Payment Gateway', 'Product Setup'],
    level: 88,
  },
  {
    icon: '💻', title: 'Front-End Development', accent: '#3ecfcf',
    desc: 'Building responsive, mobile-first interfaces with modern web technologies.',
    tags: ['HTML5', 'CSS3', 'JavaScript ES6', 'Tailwind CSS', 'Responsive Design'],
    level: 85,
  },
  {
    icon: '🏪', title: 'Squarespace', accent: '#7c5cbf',
    desc: 'Template customization, CSS injection, e-commerce setup, domain & DNS configuration.',
    tags: ['CSS Injection', 'E-commerce', 'DNS Config', 'Template Customization'],
    level: 82,
  },
  {
    icon: '🚀', title: 'Performance & SEO', accent: '#f5a623',
    desc: 'Optimizing websites for speed, cross-browser compatibility, and search engine rankings.',
    tags: ['Performance Optimization', 'SEO', 'Cross-Browser', 'CMS Architecture'],
    level: 80,
  },
]

export default function SkillsPage() {
  return (
    <section style={{ minHeight: '100vh', padding: '9rem 2rem 6rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>Technical Skills</div>
          <h1 style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 800,
            letterSpacing: '-0.03em', lineHeight: 1.1,
          }}>
            What I <span className="gradient-text">work with</span>
          </h1>
          <p style={{ color: 'rgba(240,238,255,0.45)', maxWidth: '500px', margin: '1rem auto 0', lineHeight: 1.7 }}>
            Specialized in CMS development with a strong foundation in front-end technologies.
          </p>
        </div>

        {/* Skills grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {skills.map((skill, i) => (
            <div
              key={skill.title}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '20px', padding: '2rem',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.4s',
                animationDelay: `${i * 0.08}s`,
                position: 'relative', overflow: 'hidden',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget
                el.style.transform = 'translateY(-6px)'
                el.style.borderColor = `${skill.accent}40`
                el.style.boxShadow = `0 20px 60px ${skill.accent}15`
              }}
              onMouseLeave={e => {
                const el = e.currentTarget
                el.style.transform = 'translateY(0)'
                el.style.borderColor = 'rgba(255,255,255,0.08)'
                el.style.boxShadow = 'none'
              }}
            >
              {/* Top accent line */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                background: `linear-gradient(90deg, transparent, ${skill.accent}, transparent)`,
              }} />

              <div style={{
                width: '48px', height: '48px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', marginBottom: '1.2rem',
              }}>
                {skill.icon}
              </div>

              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                {skill.title}
              </div>
              <div style={{ color: 'rgba(240,238,255,0.45)', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1.2rem' }}>
                {skill.desc}
              </div>

              {/* Progress bar */}
              <div style={{ marginBottom: '1.2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'rgba(240,238,255,0.35)' }}>Proficiency</span>
                  <span style={{ fontSize: '0.75rem', color: skill.accent }}>{skill.level}%</span>
                </div>
                <div style={{ height: '4px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${skill.level}%`,
                    background: `linear-gradient(90deg, ${skill.accent}80, ${skill.accent})`,
                    borderRadius: '2px',
                  }} />
                </div>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {skill.tags.map(tag => (
                  <span key={tag} style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '100px', padding: '3px 10px',
                    fontSize: '0.72rem', color: 'rgba(240,238,255,0.5)',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: '5rem' }}>
          <p style={{ color: 'rgba(240,238,255,0.4)', marginBottom: '1.5rem' }}>
            Want to see these skills in action?
          </p>
          <a href="/projects" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '0.85rem 2rem', borderRadius: '100px',
            background: 'linear-gradient(135deg, #3ecfcf, #7c5cbf)',
            color: '#050508', fontWeight: 500, fontSize: '0.9rem',
            textDecoration: 'none',
          }}>
            View Projects →
          </a>
        </div>
      </div>
    </section>
  )
}
