const projects = [
  {
    icon: '🏢',
    gradient: 'linear-gradient(135deg, #0a0a2e, #1a0533)',
    glow: 'radial-gradient(circle at 30% 50%, #7c5cbf, transparent)',
    title: 'Corporate Business Websites',
    desc: 'High-performance corporate websites for US-based clients using Salient Theme & Elementor with modern, conversion-focused designs and reusable component libraries.',
    tags: ['WordPress', 'Elementor', 'Salient Theme', 'USA Client'],
    accent: '#7c5cbf',
    results: '20+ sites delivered',
  },
  {
    icon: '🛍️',
    gradient: 'linear-gradient(135deg, #001a0a, #003320)',
    glow: 'radial-gradient(circle at 70% 50%, #3ecfcf, transparent)',
    title: 'Shopify E-Commerce Stores',
    desc: 'Custom Shopify stores for UAE & Saudi Arabia clients — from Liquid theme development to full product catalogue, storefront customization & payment integration.',
    tags: ['Shopify', 'Liquid', 'E-Commerce', 'UAE Client', 'Saudi Arabia'],
    accent: '#3ecfcf',
    results: 'Multi-country deployment',
  },
  {
    icon: '🎨',
    gradient: 'linear-gradient(135deg, #1a1000, #2a1a00)',
    glow: 'radial-gradient(circle at 50% 30%, #f5a623, transparent)',
    title: 'Squarespace Brand Portals',
    desc: 'Visually refined Squarespace websites with advanced CSS injection, full DNS & domain configuration, and complete e-commerce setup for brand clients.',
    tags: ['Squarespace', 'CSS Injection', 'DNS', 'E-Commerce'],
    accent: '#f5a623',
    results: 'Custom CSS & domain setup',
  },
  {
    icon: '⚡',
    gradient: 'linear-gradient(135deg, #0a001a, #12003a)',
    glow: 'radial-gradient(circle at 50% 50%, #7c5cbf80, transparent)',
    title: 'WPBakery Custom Themes',
    desc: 'Fully custom WordPress theme development using WPBakery Page Builder — converting Figma/PSD mockups into pixel-perfect, fully functional themes.',
    tags: ['WordPress', 'WPBakery', 'Custom Theme', 'PSD to WP'],
    accent: '#7c5cbf',
    results: '15+ custom themes',
  },
  {
    icon: '🔌',
    gradient: 'linear-gradient(135deg, #001010, #002020)',
    glow: 'radial-gradient(circle at 60% 40%, #3ecfcf60, transparent)',
    title: 'Custom Plugin Development',
    desc: 'Built reusable WordPress plugins and component libraries that streamlined design-to-launch workflows, reducing client turnaround time significantly.',
    tags: ['WordPress', 'PHP', 'Custom Plugins', 'Component Library'],
    accent: '#3ecfcf',
    results: 'Reusable component system',
  },
  {
    icon: '📱',
    gradient: 'linear-gradient(135deg, #100a00, #201500)',
    glow: 'radial-gradient(circle at 40% 60%, #f5a62360, transparent)',
    title: 'Responsive UI Systems',
    desc: 'Mobile-first responsive web interfaces built with HTML5, CSS3, JavaScript ES6 & Tailwind CSS — optimized for performance and cross-browser compatibility.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Mobile-First'],
    accent: '#f5a623',
    results: 'Mobile-first design',
  },
]

export default function ProjectsPage() {
  return (
    <section style={{ minHeight: '100vh', padding: '9rem 2rem 6rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>Projects</div>
          <h1 style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 800,
            letterSpacing: '-0.03em', lineHeight: 1.1,
          }}>
            What I&apos;ve <span className="gradient-text">built</span>
          </h1>
          <p style={{ color: 'rgba(240,238,255,0.45)', maxWidth: '500px', margin: '1rem auto 0', lineHeight: 1.7 }}>
            50+ websites delivered for clients across USA, UAE & Saudi Arabia.
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
          {projects.map((project, i) => (
            <div
              key={project.title}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '24px', overflow: 'hidden',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.4s',
                animationDelay: `${i * 0.08}s`,
              }}
              onMouseEnter={e => {
                const el = e.currentTarget
                el.style.transform = 'translateY(-8px)'
                el.style.boxShadow = '0 30px 80px rgba(0,0,0,0.3)'
                el.style.borderColor = `${project.accent}40`
              }}
              onMouseLeave={e => {
                const el = e.currentTarget
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = 'none'
                el.style.borderColor = 'rgba(255,255,255,0.08)'
              }}
            >
              {/* Preview */}
              <div style={{
                height: '180px', background: project.gradient,
                position: 'relative', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                fontSize: '3rem', overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', inset: 0, opacity: 0.2,
                  background: project.glow,
                }} />
                <span style={{ position: 'relative', zIndex: 1 }}>{project.icon}</span>
                {/* Results badge */}
                <div style={{
                  position: 'absolute', bottom: '12px', right: '12px',
                  background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)',
                  border: `1px solid ${project.accent}40`,
                  borderRadius: '100px', padding: '4px 12px',
                  fontSize: '0.72rem', color: project.accent,
                }}>
                  {project.results}
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: '1.8rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1rem' }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{
                      background: `${project.accent}12`,
                      border: `1px solid ${project.accent}30`,
                      borderRadius: '100px', padding: '3px 10px',
                      fontSize: '0.72rem', color: project.accent,
                    }}>{tag}</span>
                  ))}
                </div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.6rem' }}>
                  {project.title}
                </div>
                <p style={{ color: 'rgba(240,238,255,0.45)', fontSize: '0.88rem', lineHeight: 1.7 }}>
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
