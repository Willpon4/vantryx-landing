import { NextRequest, NextResponse } from 'next/server'

// Contact form endpoint — sends mail via Microsoft Graph API (OAuth client
// credentials). No SMTP, no third-party form processor.

// Simple in-memory rate limit: max 5 submissions per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

const MAX_LEN: Record<string, number> = {
  firstName: 100,
  lastName: 100,
  email: 200,
  organization: 200,
  role: 50,
  message: 5000,
}

// Cache the Graph access token until shortly before it expires.
let cachedToken: { value: string; expiresAt: number } | null = null

async function getGraphToken(): Promise<string> {
  const { MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET } = process.env
  if (!MS_TENANT_ID || !MS_CLIENT_ID || !MS_CLIENT_SECRET) {
    throw new Error('Graph env vars not configured')
  }
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.value
  }
  const res = await fetch(
    `https://login.microsoftonline.com/${MS_TENANT_ID}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: MS_CLIENT_ID,
        client_secret: MS_CLIENT_SECRET,
        scope: 'https://graph.microsoft.com/.default',
        grant_type: 'client_credentials',
      }),
    }
  )
  if (!res.ok) {
    throw new Error(`Token request failed: ${res.status} ${await res.text()}`)
  }
  const data = (await res.json()) as { access_token: string; expires_in: number }
  cachedToken = {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in - 300) * 1000, // refresh 5 min early
  }
  return data.access_token
}

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData()

    // Honeypot: bots fill it, humans never see it. Pretend success.
    if (form.get('company_website')) {
      return NextResponse.json({ ok: true })
    }

    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    if (rateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    // Extract + validate
    const fields: Record<string, string> = {}
    for (const key of Object.keys(MAX_LEN)) {
      const value = form.get(key)
      fields[key] = typeof value === 'string' ? value.trim() : ''
    }
    const required = ['firstName', 'lastName', 'email', 'organization', 'role']
    for (const key of required) {
      if (!fields[key]) {
        return NextResponse.json(
          { ok: false, error: `Missing required field: ${key}` },
          { status: 400 }
        )
      }
    }
    for (const [key, max] of Object.entries(MAX_LEN)) {
      if (fields[key].length > max) {
        return NextResponse.json(
          { ok: false, error: `Field too long: ${key}` },
          { status: 400 }
        )
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid email address.' },
        { status: 400 }
      )
    }

    const { CONTACT_FROM, CONTACT_TO } = process.env
    if (!CONTACT_FROM || !CONTACT_TO) {
      console.error('contact route: CONTACT_FROM / CONTACT_TO not configured')
      return NextResponse.json(
        { ok: false, error: 'Server not configured.' },
        { status: 500 }
      )
    }

    const token = await getGraphToken()
    const body = [
      `Name: ${fields.firstName} ${fields.lastName}`,
      `Email: ${fields.email}`,
      `Organization: ${fields.organization}`,
      `Role: ${fields.role}`,
      ``,
      `Message:`,
      fields.message || '(none)',
      ``,
      `— Sent from vantryx.com/contact (IP: ${ip})`,
    ].join('\n')

    const sendRes = await fetch(
      `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(CONTACT_FROM)}/sendMail`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: {
            subject: `Demo request: ${fields.firstName} ${fields.lastName} — ${fields.organization}`,
            body: { contentType: 'Text', content: body },
            toRecipients: [{ emailAddress: { address: CONTACT_TO } }],
            replyTo: [{ emailAddress: { address: fields.email } }],
          },
          saveToSentItems: true,
        }),
      }
    )
    if (!sendRes.ok) {
      console.error('Graph sendMail failed:', sendRes.status, await sendRes.text())
      return NextResponse.json(
        { ok: false, error: 'Failed to send. Please try again.' },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('contact route error:', err)
    return NextResponse.json(
      { ok: false, error: 'Failed to send. Please try again.' },
      { status: 500 }
    )
  }
}
