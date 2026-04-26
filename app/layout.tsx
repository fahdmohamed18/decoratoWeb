import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Decòrato - AI-Powered Interior Design',
  description: 'Transform your space with AI-powered interior design. Generate stunning room designs using text prompts or transform existing photos with our cutting-edge AI technology.',
  keywords: ['interior design', 'AI design', 'home decoration', 'room design', 'AI interior'],
  openGraph: {
    title: 'Decòrato - AI-Powered Interior Design',
    description: 'Transform your space with AI-powered interior design.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} font-sans antialiased bg-background`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
