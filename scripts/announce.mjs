// Send a release note announcement to all confirmed subscribers.
// Usage (on the server, from the repo root):  npm run announce -- <slug>
// Example: npm run announce -- 2026-07-30-hello-world
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import matter from 'gray-matter'
import Database from 'better-sqlite3'

// ---- load .env.local (no dotenv dependency) ----
const envPath = path.join(process.cwd(), '.env.local')
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2]
  }
}

const BASE = 'https://vantryx.com'
const slug = process.argv[2]
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: npm run announce -- <slug>   (lowercase letters/digits/hyphens)')
  process.exit(1)
}

const { NEWSLETTER_FROM, NEWSLETTER_SECRET, NEWSLETTER_DB_PATH, NEWSLETTER_POSTAL_ADDRESS,
        MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET } = process.env
for (const [k, v] of Object.entries({ NEWSLETTER_FROM, NEWSLETTER_SECRET, MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET })) {
  if (!v) { console.error(`Missing env var: ${k}`); process.exit(1) }
}
if (!NEWSLETTER_POSTAL_ADDRESS) {
  console.warn('WARNING: NEWSLETTER_POSTAL_ADDRESS not set — commercial email should include a physical postal address (CAN-SPAM). Continuing anyway.')
}

// ---- load the note ----
const notePath = path.join(process.cwd(), 'content', 'release-notes', `${slug}.md`)
if (!fs.existsSync(notePath)) { console.error(`Note not found: ${notePath}`); process.exit(1) }
const { data } = matter(fs.readFileSync(notePath, 'utf8'))
if (data.draft === true) { console.error('Refusing to announce a draft note.'); process.exit(1) }
if (!data.title || !data.summary) { console.error('Note missing title/summary frontmatter.'); process.exit(1) }
const url = `${BASE}/release-notes/${slug}`

// ---- subscribers ----
const dbPath = NEWSLETTER_DB_PATH ?? path.join(process.cwd(), 'data', 'subscribers.db')
const db = new Database(dbPath, { readonly: true })
const subs = db.prepare(`SELECT email FROM subscribers WHERE status='confirmed'`).all().map(r => r.email)
console.log(`Note: "${data.title}"  →  ${subs.length} confirmed subscriber(s)`)
if (subs.length === 0) { console.log('Nothing to send.'); process.exit(0) }

// ---- graph auth ----
async function getToken() {
  const res = await fetch(`https://login.microsoftonline.com/${MS_TENANT_ID}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: MS_CLIENT_ID, client_secret: MS_CLIENT_SECRET,
      scope: 'https://graph.microsoft.com/.default', grant_type: 'client_credentials',
    }),
  })
  if (!res.ok) throw new Error(`token ${res.status}: ${await res.text()}`)
  return (await res.json()).access_token
}

function unsubToken(email) {
  const sig = crypto.createHmac('sha256', NEWSLETTER_SECRET)
    .update(`unsubscribe:${email.toLowerCase()}`).digest('base64url')
  return `${Buffer.from(email.toLowerCase()).toString('base64url')}.${sig}`
}

function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') }

const token = await getToken()
let sent = 0, failed = 0
for (const email of subs) {
  const unsubUrl = `${BASE}/api/newsletter/unsubscribe?token=${unsubToken(email)}`
  const postal = NEWSLETTER_POSTAL_ADDRESS ? `<br>Vantryx Inc. · ${esc(NEWSLETTER_POSTAL_ADDRESS)}` : ''
  const html = `
<div style="background:#0A0A0B;color:#FAFAFA;padding:32px;font-family:system-ui,-apple-system,sans-serif">
  <p style="color:#6366F6;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin:0 0 12px">Vantryx Release Notes</p>
  <h1 style="font-size:22px;margin:0 0 12px">${esc(data.title)}</h1>
  <p style="color:#A0A0A8;line-height:1.6;margin:0 0 20px">${esc(data.summary)}</p>
  <p style="margin:0 0 28px"><a href="${url}" style="color:#6366F6">Read the full note →</a></p>
  <p style="color:#7C7C87;font-size:12px;line-height:1.6;border-top:1px solid #1E1E22;padding-top:16px">
    You're receiving this because you subscribed at vantryx.com.
    <a href="${unsubUrl}" style="color:#7C7C87">Unsubscribe</a>${postal}
  </p>
</div>`
  const text = `${data.title}\n\n${data.summary}\n\nRead: ${url}\n\nUnsubscribe: ${unsubUrl}${NEWSLETTER_POSTAL_ADDRESS ? `\nVantryx Inc. · ${NEWSLETTER_POSTAL_ADDRESS}` : ''}`
  const message = {
    subject: `${data.title} — Vantryx Release Notes`,
    body: { contentType: 'HTML', content: html },
    toRecipients: [{ emailAddress: { address: email } }],
    internetMessageHeaders: [
      { name: 'X-List-Unsubscribe', value: `<${unsubUrl}>` },
      { name: 'X-List-Unsubscribe-Post', value: 'List-Unsubscribe=One-Click' },
    ],
  }
  try {
    const res = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(NEWSLETTER_FROM)}/sendMail`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, saveToSentItems: false }),
    })
    if (!res.ok) throw new Error(`${res.status}: ${await res.text()}`)
    sent++
    process.stdout.write(`\rSent ${sent}/${subs.length}`)
  } catch (err) {
    failed++
    console.error(`\nFAILED ${email}: ${err.message}`)
  }
  await new Promise(r => setTimeout(r, 250)) // gentle pacing
}
console.log(`\nDone. Sent: ${sent}, failed: ${failed}. Plain-text fallback included; note: ${url}`)
