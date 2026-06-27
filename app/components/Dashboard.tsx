'use client'
import { useApp } from '../lib/context'
import { getSubjectStats, getDueCount } from '../lib/utils'

interface Props {
  onImport: () => void
  onStartSetup: () => void
}

export default function Dashboard({ onImport, onStartSetup }: Props) {
  const { questions, sr, history } = useApp()
  const subjectStats = getSubjectStats(questions, sr)
  const attempted = questions.filter(q => sr[q.id]?.attempted).length
  const correct = questions.filter(q => sr[q.id]?.correct && sr[q.id].correct > 0).length
  const accuracy = attempted > 0 ? Math.round(correct / attempted * 100) : null
  const due = getDueCount(questions, sr)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Quiz App</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">UPSC &amp; technical prep</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onImport}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors"
            >
              ↑ Import JSON
            </button>
            <button
              onClick={onStartSetup}
              disabled={questions.length === 0}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-lg hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
            >
              ▶ Start test
            </button>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[
            { val: questions.length, lbl: 'Total questions' },
            { val: attempted, lbl: 'Attempted' },
            { val: accuracy !== null ? accuracy + '%' : '—', lbl: 'Accuracy' },
            { val: due, lbl: 'Due for review' },
          ].map(m => (
            <div key={m.lbl} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-3 text-center">
              <div className="text-2xl font-semibold text-gray-900 dark:text-gray-100">{m.val}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{m.lbl}</div>
            </div>
          ))}
        </div>

        {/* Subjects */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 mb-4">
          <h2 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-3">Subjects</h2>
          {Object.keys(subjectStats).length === 0 ? (
            <div className="text-sm text-gray-400 dark:text-gray-500">
              No questions yet.{' '}
              <button onClick={onImport} className="text-blue-500 hover:underline">Import JSON to get started.</button>
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {Object.entries(subjectStats).map(([sub, d]) => {
                const pct = d.attempted > 0 ? Math.round(d.correct / d.attempted * 100) : null
                return (
                  <div key={sub} className="flex items-center justify-between py-2.5">
                    <div>
                      <span className="text-sm text-gray-800 dark:text-gray-200 font-medium">{sub}</span>
                      <span className="text-xs text-gray-400 dark:text-gray-500 ml-2">{d.total}q</span>
                    </div>
                    {pct !== null ? (
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${pct >= 60 ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400'}`}>
                        {pct}%
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-md">New</span>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Recent Sessions */}
        {history.length > 0 && (
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5">
            <h2 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-3">Recent sessions</h2>
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {[...history].reverse().slice(0, 6).map((h, i) => (
                <div key={i} className="flex items-center justify-between py-2.5">
                  <div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{h.date}</span>
                    <span className="text-xs text-gray-400 dark:text-gray-500 ml-2">{h.subjects.join(', ')}</span>
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${h.accuracy >= 60 ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400'}`}>
                    {h.correct}/{h.total} ({h.accuracy}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
