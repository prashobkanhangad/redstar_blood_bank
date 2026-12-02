import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'
import { TrafficTracker } from '@/components/analytics/TrafficTracker'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { MobileBottomNavigation } from '@/components/layout/MobileBottomNavigation'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Red Star Blood Donor Directory | North Kottachery',
  description:
    'Red Star Youth Center – North Kottachery Blood Bank. Find voluntary blood donors near you across North Kottachery.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <TrafficTracker />
        <div className="flex min-h-dvh flex-col">
          <Header />
          <main className="flex-1 pb-nav md:pb-0">{children}</main>
          <Footer />
          <MobileBottomNavigation />
        </div>
        <Toaster
          position="top-center"
          richColors
          closeButton
          toastOptions={{ className: 'font-sans' }}
        />
      </body>
    </html>
  )
}
