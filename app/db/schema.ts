import {
  pgTable, text, integer, boolean, timestamp, jsonb, uuid, real, primaryKey
} from 'drizzle-orm/pg-core'

// ── NextAuth required tables ──────────────────────────────────────────────────

export const users = pgTable('users', {
  id: text('id').primaryKey(),
  name: text('name'),
  email: text('email').notNull().unique(),
  emailVerified: timestamp('emailVerified', { mode: 'date' }),
  image: text('image'),
})

export const accounts = pgTable('accounts', {
  userId: text('userId').notNull().references(() => users.id, { onDelete: 'cascade' }),
  type: text('type').notNull(),
  provider: text('provider').notNull(),
  providerAccountId: text('providerAccountId').notNull(),
  refresh_token: text('refresh_token'),
  access_token: text('access_token'),
  expires_at: integer('expires_at'),
  token_type: text('token_type'),
  scope: text('scope'),
  id_token: text('id_token'),
  session_state: text('session_state'),
}, (table) => ({
  pk: primaryKey({ columns: [table.provider, table.providerAccountId] }),
}))

export const sessions = pgTable('sessions', {
  sessionToken: text('sessionToken').primaryKey(),
  userId: text('userId').notNull().references(() => users.id, { onDelete: 'cascade' }),
  expires: timestamp('expires', { mode: 'date' }).notNull(),
})

export const verificationTokens = pgTable('verificationTokens', {
  identifier: text('identifier').notNull(),
  token: text('token').notNull(),
  expires: timestamp('expires', { mode: 'date' }).notNull(),
}, (table) => ({
  pk: primaryKey({ columns: [table.identifier, table.token] }),
}))

// ── App tables ─────────────────────────────────────────────────────────────────

export const questions = pgTable('questions', {
  id: text('id').notNull(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  subject: text('subject').notNull().default('General'),
  topic: text('topic'),
  question: text('question').notNull(),
  options: jsonb('options').notNull(),
  answer: integer('answer').notNull(),
  explanation: text('explanation'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  pk: primaryKey({ columns: [table.id, table.userId] }),
}))

export const srData = pgTable('sr_data', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  questionId: text('question_id').notNull(),
  interval: integer('interval').notNull().default(1),
  ef: real('ef').notNull().default(2.5),
  reps: integer('reps').notNull().default(0),
  attempted: integer('attempted').notNull().default(0),
  correct: integer('correct').notNull().default(0),
  lastWrong: boolean('last_wrong').notNull().default(false),
  nextReview: timestamp('next_review', { mode: 'date' }),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const quizHistory = pgTable('quiz_history', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  date: text('date').notNull(),
  subjects: jsonb('subjects').notNull(),
  correct: integer('correct').notNull(),
  total: integer('total').notNull(),
  accuracy: integer('accuracy').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})
