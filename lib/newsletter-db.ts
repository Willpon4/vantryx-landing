import fs from 'fs'
import path from 'path'

// Subscriber store: plain JSON file with atomic writes (temp file + rename).
// Safe for our deployment: single pm2 fork process, low write volume.
// Production path (outside repo, survives deploys):
//   NEWSLETTER_DB_PATH=/home/ubuntu/vantryx-data/subscribers.json

const DB_PATH =
  process.env.NEWSLETTER_DB_PATH ?? path.join(process.cwd(), 'data', 'subscribers.json')

type Status = 'pending' | 'confirmed' | 'unsubscribed'

interface Subscriber {
  status: Status
  created_at: string
  confirmed_at?: string
  unsubscribed_at?: string
}

type Store = Record<string, Subscriber>

function load(): Store {
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8')) as Store
  } catch {
    return {}
  }
}

function save(store: Store): void {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true })
  const tmp = `${DB_PATH}.tmp`
  fs.writeFileSync(tmp, JSON.stringify(store, null, 2), { mode: 0o600 })
  fs.renameSync(tmp, DB_PATH) // atomic on same filesystem
}

export function upsertPending(email: string): 'created' | 'already_confirmed' {
  const store = load()
  const e = email.toLowerCase()
  if (store[e]?.status === 'confirmed') return 'already_confirmed'
  store[e] = {
    status: 'pending',
    created_at: store[e]?.created_at ?? new Date().toISOString(),
  }
  save(store)
  return 'created'
}

export function confirmSubscriber(email: string): boolean {
  const store = load()
  const e = email.toLowerCase()
  if (!store[e] || store[e].status === 'confirmed') return false
  store[e] = { ...store[e], status: 'confirmed', confirmed_at: new Date().toISOString() }
  save(store)
  return true
}

export function unsubscribe(email: string): boolean {
  const store = load()
  const e = email.toLowerCase()
  if (!store[e]) return false
  store[e] = { ...store[e], status: 'unsubscribed', unsubscribed_at: new Date().toISOString() }
  save(store)
  return true
}

export function listConfirmed(): string[] {
  const store = load()
  return Object.keys(store).filter((e) => store[e].status === 'confirmed')
}
