import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ErrorBoundary from '@/components/ErrorBoundary'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'Game of Threads — Wear Your Legacy',
  description: 'Handcrafted clothing made to order. No fast fashion. Shop unique designs by Vansh & Vaishnavi.',
  keywords: 'clothing, fashion, made to order, handcrafted, India, Game of Threads',
  openGraph: {
    title: 'Game of Threads — Wear Your Legacy',
    description: 'Handcrafted fits made to order. No fast fashion.',
    type: 'website',
    siteName: 'Game of Threads',
  }
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Toaster position="top-center" toastOptions={{
          duration: 3000,
          style: { fontFamily: 'Raleway, sans-serif', fontSize: 14 }
        }} />
        <Navbar />
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
        <Footer />
      </body>
    </html>
  )
}