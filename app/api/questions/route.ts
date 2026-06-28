import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { db } from '@/app/db'
import { questions } from '@/app/db/schema'
import { eq, and } from 'drizzle-orm'
import { validateQuestions } from '@/app/lib/utils'

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const rows = await db.select().from(questions).where(eq(questions.userId, session.user.id))
  const qs = rows.map(r => ({
    id: r.id,
    subject: r.subject,
    topic: r.topic ?? undefined,
    question: r.question,
    options: r.options as string[],
    answer: r.answer,
    explanation: r.explanation ?? undefined,
  }))
  return NextResponse.json(qs)
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const userId = session.user.id

  const body = await req.json()
  const { valid, error } = validateQuestions(body)
  if (error) return NextResponse.json({ error }, { status: 400 })

  // Upsert: delete existing for this user then re-insert
  await db.delete(questions).where(eq(questions.userId, userId))
  if (valid.length > 0) {
    await db.insert(questions).values(
      valid.map(q => ({
        id: q.id,
        userId,
        subject: q.subject,
        topic: q.topic ?? null,
        question: q.question,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation ?? null,
      }))
    )
  }
  return NextResponse.json({ imported: valid.length })
}
