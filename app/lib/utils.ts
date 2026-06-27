import { SRData, Question, HistoryEntry } from '../types'

export const SAMPLE_QUESTIONS: Question[] = [
  { id: 's1', subject: 'Polity', topic: 'Parliament', question: 'The maximum gap between two sessions of Parliament is:', options: ['3 months', '6 months', '9 months', '12 months'], answer: 1, explanation: 'Under Article 85, the gap between two sessions cannot exceed six months.' },
  { id: 's2', subject: 'Polity', topic: 'Fundamental Rights', question: 'Which article guarantees the right to equality before law?', options: ['Article 13', 'Article 14', 'Article 15', 'Article 16'], answer: 1, explanation: 'Article 14 guarantees equality before law and equal protection of laws.' },
  { id: 's3', subject: 'Polity', topic: 'Directive Principles', question: 'Directive Principles of State Policy are contained in:', options: ['Part III', 'Part IV', 'Part V', 'Part VI'], answer: 1, explanation: 'DPSPs are in Part IV of the Constitution (Articles 36–51).' },
  { id: 's4', subject: 'History', topic: 'Modern India', question: 'The Indian National Congress was founded in:', options: ['1882', '1885', '1890', '1905'], answer: 1, explanation: 'INC was founded in 1885 by A.O. Hume.' },
  { id: 's5', subject: 'History', topic: 'Ancient India', question: 'The Harappan civilization is also known as:', options: ['Vedic civilization', 'Indus Valley civilization', 'Dravidian civilization', 'Aryan civilization'], answer: 1, explanation: 'Harappan civilization is synonymous with the Indus Valley civilization.' },
  { id: 's6', subject: 'Geography', topic: 'Physical', question: 'The Tropic of Cancer passes through how many Indian states?', options: ['6', '7', '8', '9'], answer: 2, explanation: 'The Tropic of Cancer passes through 8 Indian states.' },
  { id: 's7', subject: 'Economy', topic: 'Banking', question: 'RBI was established in:', options: ['1930', '1935', '1947', '1950'], answer: 1, explanation: 'The Reserve Bank of India was established on April 1, 1935.' },
  { id: 's8', subject: 'Economy', topic: 'Planning', question: 'NITI Aayog replaced which body?', options: ['Finance Commission', 'Planning Commission', 'CCI', 'SEBI'], answer: 1, explanation: 'NITI Aayog replaced the Planning Commission in January 2015.' },
  { id: 's9', subject: 'Sociology', topic: 'Social Institutions', question: 'The term "Social Fact" was coined by:', options: ['Max Weber', 'Karl Marx', 'Emile Durkheim', 'Auguste Comte'], answer: 2, explanation: 'Emile Durkheim introduced the concept of Social Facts as external, coercive forces.' },
  { id: 's10', subject: 'Sociology', topic: 'Stratification', question: 'Which type of social mobility involves moving up the social hierarchy?', options: ['Horizontal mobility', 'Downward mobility', 'Upward mobility', 'Intergenerational mobility'], answer: 2, explanation: 'Upward mobility refers to movement to a higher social stratum.' },
  { id: 's11', subject: 'Linux', topic: 'Commands', question: 'Which command lists files including hidden ones?', options: ['ls', 'ls -l', 'ls -a', 'ls -r'], answer: 2, explanation: 'ls -a shows all files including those starting with a dot (hidden files).' },
  { id: 's12', subject: 'Linux', topic: 'Permissions', question: 'What does chmod 755 set?', options: ['rwxr-xr-x', 'rwxrwxrwx', 'rw-r--r--', 'rwx------'], answer: 0, explanation: '755 = owner(rwx=7) + group(r-x=5) + others(r-x=5).' },
]

export function updateSR(sr: Record<string, SRData>, qid: string, correct: boolean): Record<string, SRData> {
  const prev = sr[qid] || { interval: 1, ef: 2.5, reps: 0, attempted: 0, correct: 0, lastWrong: false, nextReview: 0 }
  const r = { ...prev }
  r.attempted++
  if (correct) {
    r.correct++
    r.lastWrong = false
    r.reps++
    if (r.reps === 1) r.interval = 1
    else if (r.reps === 2) r.interval = 6
    else r.interval = Math.round(r.interval * r.ef)
    r.ef = Math.max(1.3, r.ef + 0.1)
  } else {
    r.lastWrong = true
    r.reps = 0
    r.interval = 1
    r.ef = Math.max(1.3, r.ef - 0.2)
  }
  r.nextReview = Date.now() + r.interval * 86400000
  return { ...sr, [qid]: r }
}

export function filterByMode(
  questions: Question[],
  selectedSubjects: string[],
  mode: string,
  sr: Record<string, SRData>
): Question[] {
  const now = Date.now()
  let pool = questions.filter(q => selectedSubjects.includes(q.subject))
  if (mode === 'due') pool = pool.filter(q => { const r = sr[q.id]; return !r || !r.nextReview || r.nextReview <= now })
  else if (mode === 'wrong') pool = pool.filter(q => sr[q.id]?.lastWrong)
  else if (mode === 'unseen') pool = pool.filter(q => !sr[q.id] || !sr[q.id].attempted)
  return pool
}

export function getSubjectStats(questions: Question[], sr: Record<string, SRData>) {
  const stats: Record<string, { total: number; attempted: number; correct: number }> = {}
  questions.forEach(q => {
    if (!stats[q.subject]) stats[q.subject] = { total: 0, attempted: 0, correct: 0 }
    stats[q.subject].total++
    const r = sr[q.id]
    if (r?.attempted) {
      stats[q.subject].attempted++
      if (r.correct > 0 && r.lastWrong === false) stats[q.subject].correct++
    }
  })
  return stats
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : fallback
  } catch { return fallback }
}

export function saveToStorage<T>(key: string, value: T) {
  if (typeof window === 'undefined') return
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { }
}

export function getDueCount(questions: Question[], sr: Record<string, SRData>): number {
  const now = Date.now()
  return questions.filter(q => { const r = sr[q.id]; return !r || !r.nextReview || r.nextReview <= now }).length
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
}

export function getAccuracyFromSR(sr: Record<string, SRData>, questions: Question[]): number | null {
  const attempted = questions.filter(q => sr[q.id]?.attempted)
  if (attempted.length === 0) return null
  const correct = attempted.filter(q => sr[q.id].correct > 0).length
  return Math.round(correct / attempted.length * 100)
}

export function validateQuestions(data: unknown): { valid: Question[]; error?: string } {
  if (!Array.isArray(data)) return { valid: [], error: 'Expected a JSON array' }
  const valid: Question[] = []
  for (let i = 0; i < data.length; i++) {
    const q = data[i]
    if (!q.question || !Array.isArray(q.options) || q.options.length < 2 || q.answer === undefined) {
      return { valid: [], error: `Question ${i + 1} is missing required fields (question, options, answer)` }
    }
    valid.push({ id: q.id || `q_${i}`, subject: q.subject || 'General', topic: q.topic, question: q.question, options: q.options, answer: Number(q.answer), explanation: q.explanation })
  }
  return { valid }
}
