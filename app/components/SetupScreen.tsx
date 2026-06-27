'use client'
import { useState, useEffect } from 'react'
import { useApp } from '../lib/context'
import { getSubjectStats, filterByMode } from '../lib/utils'
import { TestSettings } from '../types'

interface Props {
  onBack: () => void
  onStart: (settings: TestSettings) => void
}

export default function SetupScreen({ onBack, onStart }: Props) {
  const { questions, sr } = useApp()
  const subjectStats = getSubjectStats(questions, sr)
  const allSubjects = Object.keys(subjectStats)

  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(allSubjects)
  const [mode, setMode] = useState<TestSettings['mode']>('all')
  const [timerSec, setTimerSec] = useState(60)
  const [count, setCount] = useState(20)
  const [shuffle, setShuffle] = useState(true)

  useEffect(() => { setSelectedSubjects(allSubjects) }, [questions])

  const toggleSubject = (sub: string) => {
    setSelectedSubjects(prev =>
      prev.includes(sub) ? prev.filter(s => s !== sub) : [...prev, sub]
    )
  }

  const available = filterByMode(questions, selectedSubjects, mode, sr)

  const handleStart = () => {
    if (available.length === 0 || selectedSubjects.length === 0) return
    onStart({ selectedSubjects, mode, timerSec, count, shuffle })
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <button onClick={onBack} className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400">
            ← Back
          </button>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Test settings</h1>
        </div>

        {/* Subject selection */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-medium text-gray-900 dark:text-gray-100">Subjects</h2>
            <div className="flex gap-2 text-xs">
              <button onClick={() => setSelectedSubjects(allSubjects)} className="text-blue-500 hover:underline">All</button>
              <span className="text-gray-300 dark:text-gray-600">·</span>
              <button onClick={() => setSelectedSubjects([])} className="text-gray-400 hover:underline">None</button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {allSubjects.map(sub => (
              <button
                key={sub}
                onClick={() => toggleSubject(sub)}
                className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                  selectedSubjects.includes(sub)
                    ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 border-gray-900 dark:border-gray-100'
                    : 'border-gray-300 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-400 dark:hover:border-gray-600'
                }`}
              >
                {sub}
                <span className={`ml-1.5 text-xs ${selectedSubjects.includes(sub) ? 'opacity-60' : 'opacity-50'}`}>
                  {subjectStats[sub].total}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Settings grid */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 mb-4">
          <h2 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-4">Options</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1.5">Mode</label>
              <select
                value={mode}
                onChange={e => setMode(e.target.value as TestSettings['mode'])}
                className="w-full text-sm bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-gray-800 dark:text-gray-200 focus:outline-none focus:border-blue-400"
              >
                <option value="all">All questions</option>
                <option value="due">Due for review (SR)</option>
                <option value="wrong">Previously wrong</option>
                <option value="unseen">Unseen only</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1.5">Seconds per question</label>
              <input
                type="number"
                value={timerSec}
                min={10}
                max={300}
                onChange={e => setTimerSec(Number(e.target.value))}
                className="w-full text-sm bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-gray-800 dark:text-gray-200 focus:outline-none focus:border-blue-400"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1.5">Max questions</label>
              <input
                type="number"
                value={count}
                min={1}
                max={200}
                onChange={e => setCount(Number(e.target.value))}
                className="w-full text-sm bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-gray-800 dark:text-gray-200 focus:outline-none focus:border-blue-400"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1.5">Shuffle questions</label>
              <select
                value={shuffle ? '1' : '0'}
                onChange={e => setShuffle(e.target.value === '1')}
                className="w-full text-sm bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-gray-800 dark:text-gray-200 focus:outline-none focus:border-blue-400"
              >
                <option value="1">Yes</option>
                <option value="0">No</option>
              </select>
            </div>
          </div>
        </div>

        {/* Start */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {available.length > 0
              ? `${Math.min(count, available.length)} questions available`
              : <span className="text-red-500">No questions match this filter</span>}
          </span>
          <button
            onClick={handleStart}
            disabled={available.length === 0 || selectedSubjects.length === 0}
            className="px-5 py-2.5 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-sm font-medium rounded-lg hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
          >
            Start test →
          </button>
        </div>
      </div>
    </div>
  )
}
