'use client'
import { useSession, signOut } from 'next-auth/react'

export default function Header() {
  const { data: session } = useSession()
  if (!session) return null

  return (
    <div className="fixed top-0 right-0 left-0 z-10 bg-white/80 dark:bg-gray-950/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-2xl mx-auto px-4 h-12 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Quiz App</span>
        <div className="flex items-center gap-3">
          {session.user?.image && (
            <img src={session.user.image} alt="avatar" className="w-6 h-6 rounded-full" />
          )}
          <span className="text-sm text-gray-500 dark:text-gray-400">{session.user?.name}</span>
          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="text-xs text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  )
}
