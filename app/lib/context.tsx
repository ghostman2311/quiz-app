'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { Question, SRData, HistoryEntry, SessionAnswer } from '../types'
import { loadFromStorage, saveToStorage } from '../lib/utils'

interface AppState {
  questions: Question[]
  sr: Record<string, SRData>
  history: HistoryEntry[]
  session: SessionAnswer[]
  setQuestions: (q: Question[]) => void
  setSR: (sr: Record<string, SRData>) => void
  addHistory: (h: HistoryEntry) => void
  setSession: (s: SessionAnswer[]) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [questions, setQuestionsState] = useState<Question[]>([])
  const [sr, setSRState] = useState<Record<string, SRData>>({})
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [session, setSession] = useState<SessionAnswer[]>([])

  useEffect(() => {
    setQuestionsState(loadFromStorage('quiz_questions', []))
    setSRState(loadFromStorage('quiz_sr', {}))
    setHistory(loadFromStorage('quiz_history', []))
  }, [])

  const setQuestions = (q: Question[]) => { setQuestionsState(q); saveToStorage('quiz_questions', q) }
  const setSR = (s: Record<string, SRData>) => { setSRState(s); saveToStorage('quiz_sr', s) }
  const addHistory = (h: HistoryEntry) => {
    const next = [...history, h]
    setHistory(next)
    saveToStorage('quiz_history', next)
  }

  return (
    <AppContext.Provider value={{ questions, sr, history, session, setQuestions, setSR, addHistory, setSession }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
