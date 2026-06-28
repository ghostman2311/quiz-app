'use client'
import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react'
import { Question, SRData, HistoryEntry, SessionAnswer } from '../types'

interface AppState {
  questions: Question[]
  sr: Record<string, SRData>
  history: HistoryEntry[]
  session: SessionAnswer[]
  loading: boolean
  setQuestions: (q: Question[]) => Promise<void>
  syncSR: (updates: Record<string, SRData>) => Promise<void>
  setSR: (sr: Record<string, SRData>) => void
  addHistory: (h: HistoryEntry) => Promise<void>
  setSession: (s: SessionAnswer[]) => void
  refresh: () => Promise<void>
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [questions, setQuestionsState] = useState<Question[]>([])
  const [sr, setSRState] = useState<Record<string, SRData>>({})
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [session, setSession] = useState<SessionAnswer[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      const [qRes, srRes, hRes] = await Promise.all([
        fetch('/api/questions'),
        fetch('/api/sr'),
        fetch('/api/history'),
      ])
      if (qRes.ok) setQuestionsState(await qRes.json())
      if (srRes.ok) setSRState(await srRes.json())
      if (hRes.ok) setHistory(await hRes.json())
    } catch (e) {
      console.error('Failed to load data', e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const setQuestions = async (q: Question[]) => {
    const res = await fetch('/api/questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(q),
    })
    if (res.ok) setQuestionsState(q)
    else throw new Error(await res.text())
  }

  // Called after a quiz session with the updated SR map
  const syncSR = async (updates: Record<string, SRData>) => {
    setSRState(updates)
    const payload = Object.entries(updates).map(([questionId, d]) => ({
      questionId, ...d,
    }))
    await fetch('/api/sr', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  }

  const setSR = (s: Record<string, SRData>) => setSRState(s)

  const addHistory = async (h: HistoryEntry) => {
    setHistory(prev => [h, ...prev])
    await fetch('/api/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(h),
    })
  }

  return (
    <AppContext.Provider value={{ questions, sr, history, session, loading, setQuestions, syncSR, setSR, addHistory, setSession, refresh }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
