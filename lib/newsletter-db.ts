import Database from 'better-sqlite3'
import fs from 'fs'
import path from 'path'

// SQLite lives OUTSIDE the repo in production (survives deploys):
// set NEWSLETTER_DB_PATH=/home/ubuntu/vantryx-data/subscribers.db
const DB_PATH =
  process.env.NEWSLETTER_DB_PATH ?? path.join(process.cwd(), 'data', 'subscribers.db')

let db: Database.Database | null = null

function getDb(): Database.Database {
  if (db) return db
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true })
  db = new Database(DB_PATH)
  db.pragma('journal_mode = WAL')
  db.exec(`CREATE TABLE IF NOT EXISTS subscribers (
    email TEXT PRIMARY KEY,
    status TEXT NOT NULL CHECK (status IN ('pending','confirmed','unsubscribed')),
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    confirmed_at TEXT,
    unsubscribed_at TEXT
  )`)
  return db
}

export function upsertPending(email: string): 'created' | 'already_confirmed' {
  const d = getDb()
  const e = email.toLowerCase()
  const row = d.prepare('SELECT status FROM subscribers WHERE email = ?').get(e) as
    | { status: string }
    | undefined
  if (row?.status === 'confirmed') return 'already_confirmed'
  d.prepare(
    `INSERT INTO subscribers (email, status) VALUES (?, 'pending')
     ON CONFLICT(email) DO UPDATE SET status='pending'`
  ).run(e)
  return 'created'
}

export function confirmSubscriber(email: string): boolean {
  const info = getDb()
    .prepare(
      `UPDATE subscribers SET status='confirmed', confirmed_at=datetime('now')
       WHERE email = ? AND status != 'confirmed'`
    )
    .run(email.toLowerCase())
  return info.changes > 0
}

export function unsubscribe(email: string): boolean {
  const info = getDb()
    .prepare(
      `UPDATE subscribers SET status='unsubscribed', unsubscribed_at=datetime('now')
       WHERE email = ?`
    )
    .run(email.toLowerCase())
  return info.changes > 0
}

export function listConfirmed(): string[] {
  return (
    getDb().prepare(`SELECT email FROM subscribers WHERE status='confirmed'`).all() as {
      email: string
    }[]
  ).map((r) => r.email)
}
