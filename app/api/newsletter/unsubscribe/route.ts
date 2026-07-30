import { NextRequest } from 'next/server'
import { verifyToken } from '@/lib/newsletter-tokens'
import { unsubscribe } from '@/lib/newsletter-db'

function page(title: string, body: string): Response {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${title} — Vantryx</title>
<style>body{background:#0A0A0B;color:#FAFAFA;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0}
main{max-width:28rem;padding:2rem;text-align:center}h1{font-size:1.5rem}p{color:#A0A0A8;line-height:1.6}
a{color:#6366F6;text-decoration:none}</style></head>
<body><main><h1>${title}</h1><p>${body}</p><p><a href="/release-notes">← Release notes</a></p></main></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  )
}

// POST supports RFC 8058 One-Click List-Unsubscribe; GET serves the email footer link.
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token') ?? ''
  const email = verifyToken('unsubscribe', token)
  if (!email) return page('Invalid link', 'This unsubscribe link is invalid or malformed.')
  unsubscribe(email)
  return page("You're unsubscribed.", 'You will no longer receive release note emails from Vantryx.')
}

export async function POST(req: NextRequest) {
  return GET(req)
}
