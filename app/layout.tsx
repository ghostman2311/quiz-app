import type { Metadata } from 'next'
import './globals.css'
import { AppProvider } from './lib/context'

export const metadata: Metadata = {
  title: 'Quiz App',
  description: 'UPSC & technical MCQ prep with spaced repetition',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  )
}
