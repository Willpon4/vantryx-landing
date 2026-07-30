'use client'

import { useState } from 'react'
import { Mail } from 'lucide-react'

export default function SubscribeForm() {
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('loading')
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        body: new FormData(e.currentTarget),
      })
      if (!res.ok) throw new Error(String(res.status))
      setState('done')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <p className="text-muted text-sm leading-relaxed">
        Check your inbox — we sent a confirmation link. Click it and you&apos;re in.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row gap-3 max-w-md">
      {/* Honeypot */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px]">
        <label htmlFor="nl_company_website">Company Website</label>
        <input id="nl_company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor="nl_email" className="sr-only">
        Email address
      </label>
      <input
        id="nl_email"
        name="email"
        type="email"
        required
        placeholder="you@organization.com"
        className="flex-1 bg-surface border border-line px-4 py-3 text-sm text-foreground placeholder:text-subtle outline-none focus:border-accent transition-colors"
      />
      <button
        type="submit"
        disabled={state === 'loading'}
        className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-colors disabled:opacity-50"
      >
        <Mail size={14} /> {state === 'loading' ? 'Subscribing…' : 'Subscribe'}
      </button>
      {state === 'error' && (
        <p role="alert" className="text-danger text-xs sm:absolute sm:-bottom-6">
          Something went wrong — please try again.
        </p>
      )}
    </form>
  )
}
