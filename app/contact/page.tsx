'use client'
import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate send — replace with EmailJS or Formspree in production
    await new Promise(r => setTimeout(r, 1500))
    setStatus('sent')
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section style={{ minHeight: '100vh', padding: '9rem 2rem 6rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>Get In Touch</div>
          <h1 style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 800,
            letterSpacing: '-0.03em', lineHeight: 1.1,
          }}>
            Let&apos;s build something{' '}
            <span className="gradient-text">amazing together.</span>
          </h1>
          <p style={{ color: 'rgba(240,238,255,0.45)', maxWidth: '500px', margin: '1rem auto 0', lineHeight: 1.7 }}>
            Available for freelance projects, full-time roles & collaborations.
            Based in Karachi — working with global clients.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', alignItems: 'start' }}>

          {/* Left: Info */}
          <div>
            {/* Contact cards */}
            {[
              { icon: '✉️', label: 'Email', value: 'syedmubashiralih@gmail.com', href: 'mailto:syedmubashiralih@gmail.com', accent: '#3ecfcf' },
              { icon: '📞', label: 'Phone', value: '+92-349-2188113', href: 'tel:+923492188113', accent: '#7c5cbf' },
              { icon: '📍', label: 'Location', value: 'Karachi, Pakistan', href: '#', accent: '#f5a623' },
              { icon: '💼', label: 'LinkedIn', value: 'syed-mubashir-937769281', href: 'https://linkedin.com/in/syed-mubashir-937769281', accent: '#3ecfcf' },
            ].map(item => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  padding: '1.2rem 1.5rem', marginBottom: '1rem',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px', textDecoration: 'none',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = `${item.accent}50`
                  e.currentTarget.style.transform = 'translateX(6px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  e.currentTarget.style.transform = 'translateX(0)'
                }}
              >
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px',
                  background: `${item.accent}15`,
                  border: `1px solid ${item.accent}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem', flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: item.accent, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '2px' }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#f0eeff' }}>{item.value}</div>
                </div>
              </a>
            ))}

            {/* Availability badge */}
            <div style={{
              marginTop: '2rem',
              background: 'rgba(62,207,207,0.06)',
              border: '1px solid rgba(62,207,207,0.2)',
              borderRadius: '16px', padding: '1.2rem 1.5rem',
              display: 'flex', alignItems: 'center', gap: '12px',
            }}>
              <span className="pulse-dot" style={{
                width: '8px', height: '8px',
                background: '#3ecfcf', borderRadius: '50',
                display: 'inline-block', flexShrink: 0,
              }} />
              <div>
                <div style={{ color: '#3ecfcf', fontSize: '0.85rem', fontWeight: 500 }}>Available for Work</div>
                <div style={{ color: 'rgba(240,238,255,0.4)', fontSize: '0.78rem', marginTop: '2px' }}>
                  Open to freelance & full-time opportunities
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '24px', padding: '2.5rem',
            backdropFilter: 'blur(10px)',
          }}>
            {status === 'sent' ? (
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                  Message Sent!
                </div>
                <div style={{ color: 'rgba(240,238,255,0.45)' }}>
                  Shukriya! Main jald hi jawab dunga.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(240,238,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px' }}>
                      Your Name
                    </label>
                    <input
                      type="text" name="name" required
                      value={form.name} onChange={handleChange}
                      placeholder="John Doe"
                      style={{
                        width: '100%', padding: '0.85rem 1rem',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px', color: '#f0eeff',
                        fontSize: '0.9rem', outline: 'none',
                        fontFamily: 'Space Grotesk, sans-serif',
                        transition: 'border-color 0.3s',
                      }}
                      onFocus={e => { e.target.style.borderColor = '#3ecfcf60' }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(240,238,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px' }}>
                      Email Address
                    </label>
                    <input
                      type="email" name="email" required
                      value={form.email} onChange={handleChange}
                      placeholder="john@example.com"
                      style={{
                        width: '100%', padding: '0.85rem 1rem',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px', color: '#f0eeff',
                        fontSize: '0.9rem', outline: 'none',
                        fontFamily: 'Space Grotesk, sans-serif',
                        transition: 'border-color 0.3s',
                      }}
                      onFocus={e => { e.target.style.borderColor = '#3ecfcf60' }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)' }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(240,238,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px' }}>
                    Subject
                  </label>
                  <select
                    name="subject" required
                    value={form.subject} onChange={handleChange}
                    style={{
                      width: '100%', padding: '0.85rem 1rem',
                      background: '#0a0a12',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px', color: form.subject ? '#f0eeff' : 'rgba(240,238,255,0.3)',
                      fontSize: '0.9rem', outline: 'none',
                      fontFamily: 'Space Grotesk, sans-serif',
                    }}
                  >
                    <option value="" disabled>Select a subject...</option>
                    <option value="wordpress">WordPress Development</option>
                    <option value="shopify">Shopify Development</option>
                    <option value="squarespace">Squarespace Project</option>
                    <option value="frontend">Front-End Development</option>
                    <option value="fulltime">Full-Time Opportunity</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(240,238,255,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px' }}>
                    Message
                  </label>
                  <textarea
                    name="message" required rows={5}
                    value={form.message} onChange={handleChange}
                    placeholder="Tell me about your project..."
                    style={{
                      width: '100%', padding: '0.85rem 1rem',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px', color: '#f0eeff',
                      fontSize: '0.9rem', outline: 'none', resize: 'vertical',
                      fontFamily: 'Space Grotesk, sans-serif',
                      transition: 'border-color 0.3s',
                    }}
                    onFocus={e => { e.target.style.borderColor = '#3ecfcf60' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  style={{
                    width: '100%', padding: '0.95rem',
                    background: status === 'sending'
                      ? 'rgba(255,255,255,0.08)'
                      : 'linear-gradient(135deg, #3ecfcf, #7c5cbf)',
                    border: 'none', borderRadius: '12px',
                    color: status === 'sending' ? 'rgba(240,238,255,0.4)' : '#050508',
                    fontSize: '0.95rem', fontWeight: 600,
                    fontFamily: 'Space Grotesk, sans-serif',
                    cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s',
                    letterSpacing: '0.02em',
                  }}
                >
                  {status === 'sending' ? '⏳ Sending...' : 'Send Message →'}
                </button>

                <p style={{ textAlign: 'center', color: 'rgba(240,238,255,0.25)', fontSize: '0.78rem', marginTop: '1rem' }}>
                  Ya seedha email karen: syedmubashiralih@gmail.com
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
