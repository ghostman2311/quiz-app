import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { db } from '@/app/db'
import { quizHistory } from '@/app/db/schema'
import { eq, desc } from 'drizzle-orm'

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const rows = await db.select().from(quizHistory)
    .where(eq(quizHistory.userId, session.user.id))
    .orderBy(desc(quizHistory.createdAt))
    .limit(20)

  return NextResponse.json(rows.map(r => ({
    date: r.date,
    subjects: r.subjects as string[],
    correct: r.correct,
    total: r.total,
    accuracy: r.accuracy,
  })))
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  await db.insert(quizHistory).values({
    userId: session.user.id,
    date: body.date,
    subjects: body.subjects,
    correct: body.correct,
    total: body.total,
    accuracy: body.accuracy,
  })
  return NextResponse.json({ ok: true })
}
