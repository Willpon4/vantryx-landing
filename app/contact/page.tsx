'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Send } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget
    const data = new FormData(form)
    await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' }
    })
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="pt-24">
      <section className="py-20 px-6 border-b border-[#1E1E22]">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#6366F6] text-xs font-medium tracking-widest uppercase mb-4">
            Contact
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-[#FAFAFA] max-w-2xl leading-tight">
            Request a demo.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[#A0A0A8] mt-4 max-w-lg leading-relaxed">
            We'll walk you through SCOUT and RELAY running in a denied environment scenario. Fill out the form and we'll be in touch within 24 hours.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Form */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            {submitted ? (
              <div className="border border-[#1E1E22] bg-[#111113] p-10 text-center">
                <div className="w-10 h-10 bg-[#6366F6]/10 border border-[#6366F6]/20 flex items-center justify-center mx-auto mb-4">
                  <Send size={18} className="text-[#6366F6]" />
                </div>
                <h3 className="text-[#FAFAFA] font-semibold mb-2">Request received.</h3>
                <p className="text-[#A0A0A8] text-sm">We'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[#A0A0A8] text-xs tracking-widest uppercase">First Name</label>
                    <input name="firstName" required className="bg-[#111113] border border-[#1E1E22] px-4 py-3 text-sm text-[#FAFAFA] outline-none focus:border-[#6366F6] transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[#A0A0A8] text-xs tracking-widest uppercase">Last Name</label>
                    <input name="lastName" required className="bg-[#111113] border border-[#1E1E22] px-4 py-3 text-sm text-[#FAFAFA] outline-none focus:border-[#6366F6] transition-colors" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[#A0A0A8] text-xs tracking-widest uppercase">Email</label>
                  <input name="email" type="email" required className="bg-[#111113] border border-[#1E1E22] px-4 py-3 text-sm text-[#FAFAFA] outline-none focus:border-[#6366F6] transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[#A0A0A8] text-xs tracking-widest uppercase">Organization</label>
                  <input name="organization" required className="bg-[#111113] border border-[#1E1E22] px-4 py-3 text-sm text-[#FAFAFA] outline-none focus:border-[#6366F6] transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[#A0A0A8] text-xs tracking-widest uppercase">Role</label>
                  <select name="role" required className="bg-[#111113] border border-[#1E1E22] px-4 py-3 text-sm text-[#FAFAFA] outline-none focus:border-[#6366F6] transition-colors appearance-none">
                    <option value="">Select a role</option>
                    <option value="analyst">Intelligence Analyst</option>
                    <option value="operator">Operator</option>
                    <option value="investor">Investor</option>
                    <option value="government">Government / DoD</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[#A0A0A8] text-xs tracking-widest uppercase">Message</label>
                  <textarea name="message" rows={4} className="bg-[#111113] border border-[#1E1E22] px-4 py-3 text-sm text-[#FAFAFA] outline-none focus:border-[#6366F6] transition-colors resize-none" />
                </div>
                <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#6366F6] hover:bg-[#4F46E5] text-white text-sm font-medium transition-colors disabled:opacity-50">
                  {loading ? 'Sending...' : 'Submit Request'}
                  <Send size={14} />
                </button>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-col gap-10">
            <div>
              <p className="text-[#6366F6] text-xs tracking-widest uppercase mb-3">Direct Contact</p>
              <p className="text-[#FAFAFA] text-sm font-medium">abbibrinson@vantryx.com</p>
            </div>
            <div>
              <p className="text-[#6366F6] text-xs tracking-widest uppercase mb-3">What to Expect</p>
              <div className="flex flex-col gap-4">
                {[
                  ['Response time', '24 hours'],
                  ['Demo format', 'Live walkthrough — SCOUT and RELAY in a denied environment scenario'],
                  ['Duration', '30-45 minutes'],
                  ['Requirements', 'None — we handle the setup'],
                ].map(([label, value]) => (
                  <div key={label} className="border-l-2 border-[#1E1E22] pl-4">
                    <p className="text-[#52525B] text-xs mb-1">{label}</p>
                    <p className="text-[#A0A0A8] text-sm">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}