import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap'
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'PearlTech | AI-Powered Business Automation',
  description: 'Transform your business operations with intelligent automation. PearlTech helps companies save time, reduce costs, and scale efficiently with cutting-edge AI technology.',
  generator: 'PearlTech',
  keywords: ['AI automation', 'business automation', 'workflow automation', 'AI tools', 'enterprise software'],
  authors: [{ name: 'PearlTech' }],
  icons: {
    icon: 'https://raw.githubusercontent.com/sufiprog/logo/refs/heads/main/Untitled%20design.png',
    apple: 'https://raw.githubusercontent.com/sufiprog/logo/refs/heads/main/Untitled%20design.png',
  },
  openGraph: {
    title: 'PearlTech | AI-Powered Business Automation',
    description: 'Transform your business operations with intelligent automation.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f8f6' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a2e' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
