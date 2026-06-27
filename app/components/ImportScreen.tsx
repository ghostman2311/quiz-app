'use client'
import { useState } from 'react'
import { useApp } from '../lib/context'
import { validateQuestions, SAMPLE_QUESTIONS } from '../lib/utils'

interface Props {
  onBack: () => void
}

export default function ImportScreen({ onBack }: Props) {
  const { setQuestions } = useApp()
  const [text, setText] = useState('')
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null)

  const handleImport = () => {
    try {
      const parsed = JSON.parse(text)
      const { valid, error } = validateQuestions(parsed)
      if (error) { setMsg({ text: error, ok: false }); return }
      setQuestions(valid)
      setMsg({ text: `✓ ${valid.length} questions imported successfully`, ok: true })
      setTimeout(onBack, 800)
    } catch {
      setMsg({ text: 'Invalid JSON — check your formatting', ok: false })
    }
  }

  const handleSample = () => {
    setText(JSON.stringify(SAMPLE_QUESTIONS, null, 2))
    setMsg(null)
  }

  const PLACEHOLDER = `[
  {
    "id": "q1",
    "subject": "Polity",
    "topic": "Fundamental Rights",
    "question": "Which article abolishes untouchability?",
    "options": ["Article 14", "Article 17", "Article 19", "Article 21"],
    "answer": 1,
    "explanation": "Article 17 abolishes untouchability in all its forms."
  }
]`

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <button onClick={onBack} className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400">
            ← Back
          </button>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Import questions</h1>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 mb-4">
          <h2 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-2">JSON format</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 leading-relaxed">
            Each question needs: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">id</code>,{' '}
            <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">subject</code>,{' '}
            <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">question</code>,{' '}
            <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">options</code> (array),{' '}
            <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">answer</code> (0-indexed).
            Optional: <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">topic</code>,{' '}
            <code className="bg-gray-100 dark:bg-gray-800 px-1 rounded text-xs">explanation</code>.
          </p>
          <textarea
            value={text}
            onChange={e => { setText(e.target.value); setMsg(null) }}
            placeholder={PLACEHOLDER}
            className="w-full h-64 font-mono text-xs bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-lg p-3 text-gray-800 dark:text-gray-200 focus:outline-none focus:border-blue-400 dark:focus:border-blue-500 resize-y"
          />
          <div className="flex items-center gap-3 mt-3">
            <button
              onClick={handleImport}
              disabled={!text.trim()}
              className="px-4 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-sm rounded-lg hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
            >
              Import
            </button>
            <button
              onClick={handleSample}
              className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
            >
              Load sample (12 questions)
            </button>
            {msg && (
              <span className={`text-sm ${msg.ok ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                {msg.text}
              </span>
            )}
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl p-4 text-sm text-blue-700 dark:text-blue-300 leading-relaxed">
          <strong>Tip:</strong> Questions are saved to localStorage and persist across sessions. Import new JSON to add or replace your question bank.
        </div>
      </div>
    </div>
  )
}
