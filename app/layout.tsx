import type { Metadata } from 'next'
import '@/styles/globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Versatile Minds Entertainment | Southern Soul x Hip Hop',
  description: 'Stream the roster, shop merch, and tap into Southern Soul x Hip Hop.',
  keywords: 'Versatile Minds Entertainment, Southern Soul, Hip Hop, VME, music label',
  authors: [{ name: 'Versatile Minds Entertainment' }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#e30613" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-gradient-to-br from-gray-950 via-gray-900 to-red-950 text-gray-100">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
