import React from 'react'
import type { Metadata } from 'next'
import './styles.css'

const title = '₹9 Coding Workshop | Modern Coding Academy'
const description =
  'A mobile-friendly landing page for students and coding beginners to explore a two-hour workshop, learn about the ₹9 offer, and register for a seat.'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  ),
  title,
  description,
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title,
    description,
    images: ['/workshop-student.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/workshop-student.webp'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-zinc-950 antialiased">
        <div id="root" tabIndex={-1}>
          {children}
        </div>
      </body>
    </html>
  )
}
