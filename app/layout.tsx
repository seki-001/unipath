import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import './fonts.css'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

function getMetadataBase(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (!raw) return new URL('https://unipathafrica.com')
  try {
    return new URL(raw)
  } catch {
    return new URL('https://unipathafrica.com')
  }
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: 'UniPathAfrica — University & Scholarship Discovery for African Students',
    template: '%s | UniPathAfrica',
  },
  description:
    'The cleanest, most trustworthy place for African students to discover universities and fully-funded scholarships worldwide. Compare tuition, programs, and apply.',
  openGraph: {
    siteName: 'UniPathAfrica',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@unipathafrica',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmSans.className}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
