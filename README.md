# Syed Mubashir Ali — Portfolio (Next.js)

A fully animated, 3D portfolio built with Next.js 14, Three.js, Tailwind CSS & TypeScript.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

## 📁 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero with stats & CTAs |
| About | `/about` | Bio, education, avatar |
| Skills | `/skills` | All technical skills with progress bars |
| Experience | `/experience` | Timeline of work history |
| Projects | `/projects` | 6 project cards |
| Contact | `/contact` | Working contact form |

## 🛠️ Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Three.js** — 3D particle background
- **Framer Motion** — page animations
- **Lucide React** — icons

## 📧 Enable Real Email (Contact Form)

Install EmailJS:
```bash
npm install @emailjs/browser
```

Then in `app/contact/page.tsx`, replace the `handleSubmit` function with:
```ts
import emailjs from '@emailjs/browser'

const handleSubmit = async (e) => {
  e.preventDefault()
  setStatus('sending')
  await emailjs.send(
    'YOUR_SERVICE_ID',
    'YOUR_TEMPLATE_ID',
    { ...form },
    'YOUR_PUBLIC_KEY'
  )
  setStatus('sent')
}
```

Sign up at [emailjs.com](https://emailjs.com) for free to get your keys.

## 🌐 Deploy on Vercel

```bash
npm install -g vercel
vercel
```

Or push to GitHub and connect at [vercel.com](https://vercel.com).

---

**Syed Mubashir Ali** · syedmubashiralih@gmail.com · Karachi, Pakistan
