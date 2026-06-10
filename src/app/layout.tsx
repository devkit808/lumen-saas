import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://lumenhq.io'),
  title: {
    default: 'Lumen — Business Intelligence Platform',
    template: '%s | Lumen',
  },
  description: 'Lumen transforms your business data into actionable insights. Connect every data source, build beautiful dashboards, and make decisions in seconds — not days.',
  keywords: ['business intelligence', 'analytics platform', 'data visualization', 'BI tool', 'dashboard software', 'data analytics', 'lumen analytics'],
  authors: [{ name: 'Lumen Analytics' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lumenhq.io',
    siteName: 'Lumen',
    title: 'Lumen — Business Intelligence Platform',
    description: 'Turn your data into decisions in seconds.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Lumen Analytics Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumen — Business Intelligence Platform',
    description: 'Turn your data into decisions in seconds.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f9f8f6',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
