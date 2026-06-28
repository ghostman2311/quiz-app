import type { Metadata } from 'next'
import './globals.css'
import { AppProvider } from './lib/context'
import { SessionProvider } from 'next-auth/react'
import { auth } from '@/auth'

export const metadata: Metadata = {
  title: 'Quiz App',
  description: 'UPSC & technical MCQ prep with spaced repetition',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  return (
    <html lang="en">
      <body className="font-sans">
        <SessionProvider session={session}>
          <AppProvider>
            {children}
          </AppProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
