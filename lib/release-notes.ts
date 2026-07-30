import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const NOTES_DIR = path.join(process.cwd(), 'content', 'release-notes')
import { VALID_PRODUCTS, type Product, type ReleaseNoteMeta } from './release-notes-shared'
export { formatDate, VALID_PRODUCTS } from './release-notes-shared'
export type { Product, ReleaseNoteMeta } from './release-notes-shared'

export interface ReleaseNote extends ReleaseNoteMeta {
  content: string
}

function isValidSlug(slug: string): boolean {
  // Defense-in-depth: slugs come from our own filenames, but never allow
  // anything that could look like a path traversal.
  return /^[a-z0-9-]+$/.test(slug)
}

export function getAllNotes(): ReleaseNote[] {
  if (!fs.existsSync(NOTES_DIR)) return []
  const notes: ReleaseNote[] = []

  for (const file of fs.readdirSync(NOTES_DIR)) {
    if (!file.endsWith('.md') || file === 'README.md') continue
    const slug = file.replace(/\.md$/, '')
    if (!isValidSlug(slug)) {
      console.warn(`release-notes: skipping invalid filename "${file}"`)
      continue
    }
    const raw = fs.readFileSync(path.join(NOTES_DIR, file), 'utf8')
    const { data, content } = matter(raw)

    if (data.draft === true) continue
    if (!data.title || !data.date || !data.summary) {
      console.warn(`release-notes: "${file}" missing title/date/summary — skipped`)
      continue
    }

    const products = (Array.isArray(data.products) ? data.products : [data.products])
      .filter((p): p is Product => VALID_PRODUCTS.includes(p))

    notes.push({
      slug,
      title: String(data.title),
      date: new Date(data.date).toISOString().slice(0, 10),
      products: products.length ? products : ['Platform'],
      summary: String(data.summary),
      content,
    })
  }

  return notes.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getNote(slug: string): ReleaseNote | undefined {
  if (!isValidSlug(slug)) return undefined
  return getAllNotes().find((n) => n.slug === slug)
}


