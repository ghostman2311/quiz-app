export interface Question {
  id: string
  subject: string
  topic?: string
  question: string
  options: string[]
  answer: number
  explanation?: string
}

export interface SRData {
  interval: number
  ef: number
  reps: number
  attempted: number
  correct: number
  lastWrong: boolean
  nextReview: number
}

export interface SessionAnswer {
  qid: string
  selected: number | null
  correct: boolean
  skipped: boolean
  question: Question
}

export interface HistoryEntry {
  date: string
  subjects: string[]
  correct: number
  total: number
  accuracy: number
}

export interface TestSettings {
  selectedSubjects: string[]
  mode: 'all' | 'due' | 'wrong' | 'unseen'
  timerSec: number
  count: number
  shuffle: boolean
}

export type Screen = 'home' | 'import' | 'setup' | 'quiz' | 'result'
export type ResultFilter = 'all' | 'correct' | 'wrong' | 'skipped'
