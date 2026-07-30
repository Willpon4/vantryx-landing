import { NextRequest, NextResponse } from 'next/server'
import { upsertPending } from '@/lib/newsletter-db'
import { makeToken } from '@/lib/newsletter-tokens'
import { sendGraphMail } from '@/lib/graph-mail'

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

const BASE = 'https://vantryx.com'

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData()

    // Honeypot
    if (form.get('company_website')) return NextResponse.json({ ok: true })

    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    if (rateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    const email = String(form.get('email') ?? '').trim()
    if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: 'Invalid email address.' }, { status: 400 })
    }

    const from = process.env.NEWSLETTER_FROM
    if (!from) {
      console.error('newsletter: NEWSLETTER_FROM not configured')
      return NextResponse.json({ ok: false, error: 'Server not configured.' }, { status: 500 })
    }

    const status = upsertPending(email)
    // Already confirmed? Say the same thing anyway — don't leak subscriber status.
    if (status === 'created') {
      const confirmUrl = `${BASE}/api/newsletter/confirm?token=${makeToken('confirm', email)}`
      await sendGraphMail({
        from,
        to: email,
        subject: 'Confirm your subscription — Vantryx Release Notes',
        text: [
          'Confirm your subscription to Vantryx release notes by opening this link:',
          '',
          confirmUrl,
          '',
          "If you didn't request this, ignore this email and nothing will happen.",
        ].join('\n'),
      })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('newsletter subscribe error:', err)
    return NextResponse.json(
      { ok: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
