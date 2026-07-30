// Shared Microsoft Graph mail sender (OAuth client credentials).
// Used by the contact form and the newsletter system.

let cachedToken: { value: string; expiresAt: number } | null = null

export async function getGraphToken(): Promise<string> {
  const { MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET } = process.env
  if (!MS_TENANT_ID || !MS_CLIENT_ID || !MS_CLIENT_SECRET) {
    throw new Error('Graph env vars not configured')
  }
  if (cachedToken && Date.now() < cachedToken.expiresAt) return cachedToken.value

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
  if (!res.ok) throw new Error(`Token request failed: ${res.status} ${await res.text()}`)
  const data = (await res.json()) as { access_token: string; expires_in: number }
  cachedToken = {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in - 300) * 1000,
  }
  return data.access_token
}

export interface GraphMessage {
  from: string
  to: string
  subject: string
  text: string
  html?: string
  replyTo?: string
  internetHeaders?: { name: string; value: string }[]
}

export async function sendGraphMail(msg: GraphMessage): Promise<void> {
  const token = await getGraphToken()
  const message: Record<string, unknown> = {
    subject: msg.subject,
    body: msg.html
      ? { contentType: 'HTML', content: msg.html }
      : { contentType: 'Text', content: msg.text },
    toRecipients: [{ emailAddress: { address: msg.to } }],
  }
  if (msg.replyTo) message.replyTo = [{ emailAddress: { address: msg.replyTo } }]
  if (msg.internetHeaders) message.internetMessageHeaders = msg.internetHeaders

  const res = await fetch(
    `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(msg.from)}/sendMail`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, saveToSentItems: true }),
    }
  )
  if (!res.ok) {
    throw new Error(`Graph sendMail failed: ${res.status} ${await res.text()}`)
  }
}
