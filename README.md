# Quiz App

MCQ practice app with spaced repetition — built for UPSC + technical subjects.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Features

- **Import JSON** — paste your question bank (see format below)
- **Per-question timer** — default 60s, configurable per session
- **Spaced repetition** — SM-2 algorithm; "Due for review" mode surfaces questions at the right time
- **Grading** — instant feedback with correct/wrong highlight and explanations
- **Results page** — filter by correct / wrong / skipped, see full answer breakdown
- **Dashboard** — per-subject accuracy, due count, session history
- **Persistent storage** — questions and SR data saved to localStorage

## JSON format

```json
[
  {
    "id": "q1",
    "subject": "Polity",
    "topic": "Parliament",
    "question": "The maximum gap between two sessions of Parliament is:",
    "options": ["3 months", "6 months", "9 months", "12 months"],
    "answer": 1,
    "explanation": "Under Article 85, the gap cannot exceed six months."
  }
]
```

| Field | Required | Notes |
|-------|----------|-------|
| `id` | No | Auto-generated if missing |
| `subject` | No | Defaults to "General" |
| `topic` | No | Shown as sub-label in quiz |
| `question` | Yes | |
| `options` | Yes | Array of 2–4 strings |
| `answer` | Yes | 0-indexed (0 = first option) |
| `explanation` | No | Shown after answering |

## Test modes

| Mode | What it shows |
|------|---------------|
| All questions | Full bank |
| Due for review | Questions whose SR interval has passed |
| Previously wrong | Questions you last got wrong |
| Unseen only | Never attempted |

## Project structure

```
app/
  components/
    Dashboard.tsx      # Home screen + subject stats
    ImportScreen.tsx   # JSON paste + validation
    SetupScreen.tsx    # Test configuration
    QuizScreen.tsx     # Question + timer + SR
    ResultScreen.tsx   # Score + per-question breakdown
  lib/
    context.tsx        # Global state (questions, SR, history)
    utils.ts           # SR algorithm, filters, storage helpers
  types/
    index.ts           # TypeScript types
  page.tsx             # Screen router
  layout.tsx
```

## Adding more questions

Just re-import JSON — new questions are merged by `id`. Existing SR data is preserved.
