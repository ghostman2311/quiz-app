'use client'
import { useState } from 'react'
import { SessionAnswer, ResultFilter } from '../types'

interface Props {
  answers: SessionAnswer[]
  startTime: number
  onNewTest: () => void
  onHome: () => void
}

export default function ResultScreen({ answers, startTime, onNewTest, onHome }: Props) {
  const [filter, setFilter] = useState<ResultFilter>('all')

  const correct = answers.filter(a => a.correct).length
  const wrong = answers.filter(a => !a.correct && !a.skipped).length
  const skipped = answers.filter(a => a.skipped).length
  const total = answers.length
  const accuracy = total > 0 ? Math.round(correct / total * 100) : 0

  const elapsed = Math.round((Date.now() - startTime) / 1000)
  const mins = Math.floor(elapsed / 60)
  const secs = elapsed % 60

  const filtered = answers.filter(a => {
    if (filter === 'correct') return a.correct
    if (filter === 'wrong') return !a.correct && !a.skipped
    if (filter === 'skipped') return a.skipped
    return true
  })

  const filters: { key: ResultFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: total },
    { key: 'correct', label: 'Correct', count: correct },
    { key: 'wrong', label: 'Wrong', count: wrong },
    { key: 'skipped', label: 'Skipped', count: skipped },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button onClick={onHome} className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400">
              ← Home
            </button>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Results</h1>
          </div>
          <button
            onClick={onNewTest}
            className="px-4 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
          >
            New test
          </button>
        </div>

        {/* Score hero */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 mb-4 text-center">
          <div className={`text-5xl font-semibold mb-1 ${accuracy >= 60 ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
            {accuracy}%
          </div>
          <div className="text-sm text-gray-400 dark:text-gray-500">accuracy</div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[
            { val: correct, lbl: 'Correct', color: 'text-green-600 dark:text-green-400' },
            { val: wrong, lbl: 'Wrong', color: 'text-red-500 dark:text-red-400' },
            { val: skipped, lbl: 'Skipped', color: 'text-amber-500 dark:text-amber-400' },
            { val: `${mins}m ${secs}s`, lbl: 'Time', color: 'text-gray-900 dark:text-gray-100' },
          ].map(m => (
            <div key={m.lbl} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-3 text-center">
              <div className={`text-xl font-semibold ${m.color}`}>{m.val}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{m.lbl}</div>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                filter === f.key
                  ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 border-gray-900 dark:border-gray-100'
                  : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-400 dark:hover:border-gray-600'
              }`}
            >
              {f.label}
              <span className="ml-1.5 opacity-60">{f.count}</span>
            </button>
          ))}
        </div>

        {/* Question list */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl divide-y divide-gray-100 dark:divide-gray-800">
          {filtered.length === 0 ? (
            <div className="p-5 text-sm text-gray-400 dark:text-gray-500">No items in this category.</div>
          ) : filtered.map((a, i) => {
            const q = a.question
            return (
              <div key={i} className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5 ${
                    a.correct ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400' : 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400'
                  }`}>
                    {a.correct ? '✓' : '✗'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed mb-2">{q.question}</p>
                    <div className="flex flex-wrap gap-2 text-xs mb-1">
                      {a.skipped ? (
                        <span className="text-amber-600 dark:text-amber-400">Skipped / timed out</span>
                      ) : !a.correct && a.selected !== null ? (
                        <span className="text-red-500 dark:text-red-400">Your answer: {q.options[a.selected]}</span>
                      ) : null}
                      <span className="text-green-600 dark:text-green-400">Correct: {q.options[q.answer]}</span>
                    </div>
                    {q.explanation && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{q.explanation}</p>
                    )}
                  </div>
                  <span className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-md flex-shrink-0">
                    {q.subject}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
