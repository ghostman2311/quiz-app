import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { db } from '@/app/db'
import { srData } from '@/app/db/schema'
import { eq, inArray } from 'drizzle-orm'

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const rows = await db.select().from(srData).where(eq(srData.userId, session.user.id))
  // Return as Record<questionId, SRData>
  const result: Record<string, object> = {}
  rows.forEach(r => {
    result[r.questionId] = {
      interval: r.interval,
      ef: r.ef,
      reps: r.reps,
      attempted: r.attempted,
      correct: r.correct,
      lastWrong: r.lastWrong,
      nextReview: r.nextReview ? r.nextReview.getTime() : 0,
    }
  })
  return NextResponse.json(result)
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const userId = session.user.id

  // Expect array of { questionId, interval, ef, reps, attempted, correct, lastWrong, nextReview }
  const updates: Array<{
    questionId: string; interval: number; ef: number; reps: number
    attempted: number; correct: number; lastWrong: boolean; nextReview: number
  }> = await req.json()

  for (const u of updates) {
    const existing = await db.select().from(srData)
      .where(eq(srData.userId, userId))
      .limit(1)
      .then(rows => rows.find(r => r.questionId === u.questionId))

    if (existing) {
      await db.update(srData).set({
        interval: u.interval, ef: u.ef, reps: u.reps,
        attempted: u.attempted, correct: u.correct,
        lastWrong: u.lastWrong,
        nextReview: u.nextReview ? new Date(u.nextReview) : null,
        updatedAt: new Date(),
      }).where(eq(srData.id, existing.id))
    } else {
      await db.insert(srData).values({
        userId, questionId: u.questionId,
        interval: u.interval, ef: u.ef, reps: u.reps,
        attempted: u.attempted, correct: u.correct,
        lastWrong: u.lastWrong,
        nextReview: u.nextReview ? new Date(u.nextReview) : null,
      })
    }
  }
  return NextResponse.json({ ok: true })
}
