import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://vantryx.com'),
  title: {
    default: 'Vantryx — Intelligence for disconnected environments',
    template: '%s | Vantryx',
  },
  description: "Intelligence that works where connectivity doesn't.",
  openGraph: {
    type: 'website',
    siteName: 'Vantryx',
    url: 'https://vantryx.com',
    images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Vantryx' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/og.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}