import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })

export const metadata: Metadata = {
  title: 'MenuQR — Commander depuis votre table',
  description: 'Scannez, parcourez le menu, commandez et payez sans vous lever.',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'MenuQR' },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#D4A017',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={geist.variable}>
      <body className="min-h-dvh flex flex-col bg-[var(--color-background)]">
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: '12px',
              background: '#1A1A1A',
              color: '#fff',
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#D4A017', secondary: '#fff' } },
          }}
        />
      </body>
    </html>
  )
}
