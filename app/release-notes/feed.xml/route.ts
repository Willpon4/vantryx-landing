import { getAllNotes } from '@/lib/release-notes'

const BASE = 'https://vantryx.com'

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export const dynamic = 'force-static'

export function GET() {
  const notes = getAllNotes()
  const items = notes
    .map(
      (n) => `    <item>
      <title>${esc(n.title)}</title>
      <link>${BASE}/release-notes/${n.slug}</link>
      <guid>${BASE}/release-notes/${n.slug}</guid>
      <pubDate>${new Date(n.date + 'T12:00:00Z').toUTCString()}</pubDate>
      <description>${esc(n.summary)}</description>
      <category>${n.products.map(esc).join(', ')}</category>
    </item>`
    )
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Vantryx Release Notes</title>
    <link>${BASE}/release-notes</link>
    <description>What we're building across SCOUT and RELAY.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
