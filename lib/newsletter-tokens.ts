import crypto from 'crypto'

// Stateless signed tokens: base64url(email) + '.' + HMAC(purpose:email).
// No token storage needed; secrecy lives in NEWSLETTER_SECRET.

export type TokenPurpose = 'confirm' | 'unsubscribe'

function secret(): string {
  const s = process.env.NEWSLETTER_SECRET
  if (!s || s.length < 32) {
    throw new Error('NEWSLETTER_SECRET missing or too short (need 32+ chars)')
  }
  return s
}

function hmac(purpose: TokenPurpose, email: string): string {
  return crypto
    .createHmac('sha256', secret())
    .update(`${purpose}:${email.toLowerCase()}`)
    .digest('base64url')
}

export function makeToken(purpose: TokenPurpose, email: string): string {
  return `${Buffer.from(email.toLowerCase()).toString('base64url')}.${hmac(purpose, email)}`
}

export function verifyToken(purpose: TokenPurpose, token: string): string | null {
  const dot = token.indexOf('.')
  if (dot === -1) return null
  const emailPart = token.slice(0, dot)
  const sig = token.slice(dot + 1)
  let email: string
  try {
    email = Buffer.from(emailPart, 'base64url').toString('utf8')
  } catch {
    return null
  }
  const expected = hmac(purpose, email)
  const a = Buffer.from(sig)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null
  return email
}
