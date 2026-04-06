import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import CustomCursor from '@/components/CustomCursor'
import ThreeBackground from '@/components/ThreeBackground'

export const metadata: Metadata = {
  title: 'Syed Mubashir Ali — CMS Web Developer',
  description: 'WordPress, Shopify & Squarespace Developer based in Karachi, Pakistan. 50+ websites delivered for USA, UAE & Saudi Arabia clients.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        <ThreeBackground />
        <Navbar />
        <main>{children}</main>
        <footer className="relative z-10 text-center py-8 border-t border-white/5 text-white/30 text-sm">
          <p>© 2025 Syed Mubashir Ali &nbsp;·&nbsp; CMS Web Developer &nbsp;·&nbsp; Karachi, Pakistan</p>
        </footer>
      </body>
    </html>
  )
}
