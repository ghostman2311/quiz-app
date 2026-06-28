'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import { Question, SessionAnswer, SRData } from '../types'
import { useApp } from '../lib/context'
import { updateSR } from '../lib/utils'

interface Props {
  questions: Question[]
  timerSec: number
  onFinish: (answers: SessionAnswer[]) => void
}

type AnswerState = 'unanswered' | 'answered' | 'timeout'

export default function QuizScreen({ questions, timerSec, onFinish }: Props) {
  const { sr, syncSR } = useApp()
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<SessionAnswer[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [state, setState] = useState<AnswerState>('unanswered')
  const [timeLeft, setTimeLeft] = useState(timerSec)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  // Track SR changes locally during the session
  const srRef = useRef<Record<string, SRData>>({ ...sr })

  const q = questions[idx]

  const stopTimer = useCallback(() => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null }
  }, [])

  const handleTimeUp = useCallback(() => {
    stopTimer()
    setState('timeout')
    const ans: SessionAnswer = { qid: q.id, selected: null, correct: false, skipped: true, question: q }
    setAnswers(prev => {
      const next = [...prev, ans]
      srRef.current = updateSR(srRef.current, q.id, false)
      return next
    })
  }, [q, stopTimer])

  useEffect(() => {
    setTimeLeft(timerSec)
    setState('unanswered')
    setSelected(null)
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => stopTimer()
  }, [idx, timerSec, stopTimer])

  useEffect(() => {
    if (timeLeft === 0 && state === 'unanswered') handleTimeUp()
  }, [timeLeft, state, handleTimeUp])

  const handleSelect = (optIdx: number) => {
    if (state !== 'unanswered') return
    stopTimer()
    const correct = optIdx === q.answer
    setSelected(optIdx)
    setState('answered')
    srRef.current = updateSR(srRef.current, q.id, correct)
    const ans: SessionAnswer = { qid: q.id, selected: optIdx, correct, skipped: false, question: q }
    setAnswers(prev => [...prev, ans])
  }

  const handleSkip = () => {
    if (state !== 'unanswered') return
    stopTimer()
    srRef.current = updateSR(srRef.current, q.id, false)
    const ans: SessionAnswer = { qid: q.id, selected: null, correct: false, skipped: true, question: q }
    const next = [...answers, ans]
    setAnswers(next)
    goNext(next)
  }

  const goNext = async (currentAnswers: SessionAnswer[]) => {
    if (idx + 1 >= questions.length) {
      // Sync all SR changes to DB at the end of session
      await syncSR(srRef.current)
      onFinish(currentAnswers)
    } else {
      setIdx(i => i + 1)
    }
  }

  const handleNext = () => goNext(answers)

  const timerPct = (timeLeft / timerSec) * 100
  const timerColor = timerPct > 50 ? '#22c55e' : timerPct > 25 ? '#f59e0b' : '#ef4444'
  const progress = (idx / questions.length) * 100

  const getOptClass = (i: number) => {
    const base = 'w-full text-left px-4 py-3 rounded-xl border text-sm leading-relaxed transition-colors '
    if (state === 'unanswered') return base + 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer'
    if (i === q.answer) return base + 'border-green-400 bg-green-50 dark:bg-green-900/25 text-green-800 dark:text-green-300 cursor-default'
    if (i === selected && state === 'answered' && selected !== q.answer) return base + 'border-red-400 bg-red-50 dark:bg-red-900/25 text-red-700 dark:text-red-400 cursor-default'
    return base + 'border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-400 dark:text-gray-600 cursor-default'
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500 dark:text-gray-400">Q {idx + 1} / {questions.length}</span>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              {q.subject}{q.topic ? ` · ${q.topic}` : ''}
            </span>
            <span className="text-sm font-semibold tabular-nums" style={{ color: state === 'unanswered' ? timerColor : '#9ca3af' }}>
              {state === 'answered' ? '✓' : state === 'timeout' ? 'Time!' : `${timeLeft}s`}
            </span>
          </div>
        </div>

        <div className="space-y-1 mb-5">
          <div className="h-1 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-gray-400 dark:bg-gray-500 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          <div className="h-1 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-1000 ease-linear"
              style={{ width: state === 'unanswered' ? `${timerPct}%` : '0%', background: timerColor }} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 mb-4">
          <p className="text-base text-gray-900 dark:text-gray-100 leading-relaxed">{q.question}</p>
        </div>

        <div className="space-y-2 mb-4">
          {q.options.map((opt, i) => (
            <button key={i} onClick={() => handleSelect(i)} className={getOptClass(i)} disabled={state !== 'unanswered'}>
              <span className="font-medium mr-2 text-gray-400 dark:text-gray-500">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          ))}
        </div>

        {state !== 'unanswered' && q.explanation && (
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-4">
            <div className="text-xs font-medium text-amber-600 dark:text-amber-400 mb-1">Explanation</div>
            <p className="text-sm text-amber-800 dark:text-amber-200 leading-relaxed">{q.explanation}</p>
          </div>
        )}

        <div className="flex justify-between items-center">
          {state === 'unanswered' ? (
            <button onClick={handleSkip} className="text-sm text-gray-400 dark:text-gray-500 hover:text-red-500 transition-colors">Skip</button>
          ) : <div />}
          {state !== 'unanswered' && (
            <button onClick={handleNext} className="px-5 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-sm font-medium rounded-lg hover:opacity-90 transition-opacity">
              {idx + 1 >= questions.length ? 'See results' : 'Next →'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
