'use client'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Screen, TestSettings, SessionAnswer } from './types'
import { useApp } from './lib/context'
import { filterByMode, formatDate } from './lib/utils'
import Dashboard from './components/Dashboard'
import ImportScreen from './components/ImportScreen'
import SetupScreen from './components/SetupScreen'
import QuizScreen from './components/QuizScreen'
import ResultScreen from './components/ResultScreen'
import Header from './components/Header'

export default function Page() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { questions, sr, addHistory, loading } = useApp()
  const [screen, setScreen] = useState<Screen>('home')
  const [testQuestions, setTestQuestions] = useState<Question[]>([])
  const [timerSec, setTimerSec] = useState(60)
  const [sessionAnswers, setSessionAnswers] = useState<SessionAnswer[]>([])
  const [startTime, setStartTime] = useState(0)
  const [lastSubjects, setLastSubjects] = useState<string[]>([])

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
  }, [status, router])

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-sm text-gray-400">Loading...</div>
      </div>
    )
  }

  if (!session) return null

  const handleStart = (s: TestSettings) => {
    let pool = filterByMode(questions, s.selectedSubjects, s.mode, sr)
    if (s.shuffle) pool = [...pool].sort(() => Math.random() - 0.5)
    pool = pool.slice(0, s.count)
    if (pool.length === 0) return
    setTestQuestions(pool)
    setTimerSec(s.timerSec)
    setLastSubjects([...new Set(pool.map(q => q.subject))])
    setStartTime(Date.now())
    setScreen('quiz')
  }

  const handleFinish = async (answers: SessionAnswer[]) => {
    setSessionAnswers(answers)
    const correct = answers.filter(a => a.correct).length
    const total = answers.length
    await addHistory({
      date: formatDate(new Date()),
      subjects: lastSubjects,
      correct,
      total,
      accuracy: total > 0 ? Math.round(correct / total * 100) : 0,
    })
    setScreen('result')
  }

  return (
    <>
      <Header />
      <div className="pt-12">
        {screen === 'home' && <Dashboard onImport={() => setScreen('import')} onStartSetup={() => setScreen('setup')} />}
        {screen === 'import' && <ImportScreen onBack={() => setScreen('home')} />}
        {screen === 'setup' && <SetupScreen onBack={() => setScreen('home')} onStart={handleStart} />}
        {screen === 'quiz' && testQuestions.length > 0 && (
          <QuizScreen questions={testQuestions} timerSec={timerSec} onFinish={handleFinish} />
        )}
        {screen === 'result' && (
          <ResultScreen answers={sessionAnswers} startTime={startTime} onNewTest={() => setScreen('setup')} onHome={() => setScreen('home')} />
        )}
      </div>
    </>
  )
}

// Need this here since we removed the import
type Question = import('./types').Question
