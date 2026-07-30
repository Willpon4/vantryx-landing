import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Simple in-memory rate limit: max 5 submissions per IP per 10 minutes.
// Resets on server restart — fine for a low-volume demo-request form.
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

    // Send email. All config from environment — see .env.example.
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } =
      process.env
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
      console.error('contact route: SMTP env vars not configured')
      return NextResponse.json(
        { ok: false, error: 'Server not configured.' },
        { status: 500 }
      )
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      secure: Number(SMTP_PORT ?? 587) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })

    await transporter.sendMail({
      from: `"Vantryx Website" <${SMTP_USER}>`,
      to: CONTACT_TO,
      replyTo: fields.email,
      subject: `Demo request: ${fields.firstName} ${fields.lastName} — ${fields.organization}`,
      text: [
        `Name: ${fields.firstName} ${fields.lastName}`,
        `Email: ${fields.email}`,
        `Organization: ${fields.organization}`,
        `Role: ${fields.role}`,
        ``,
        `Message:`,
        fields.message || '(none)',
        ``,
        `— Sent from vantryx.com/contact (IP: ${ip})`,
      ].join('\n'),
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('contact route error:', err)
    return NextResponse.json(
      { ok: false, error: 'Failed to send. Please try again.' },
      { status: 500 }
    )
  }
}
