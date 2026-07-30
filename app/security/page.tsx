'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Security() {
  return (
    <div className="pt-24">
      <section className="py-20 px-6 border-b border-[#1E1E22]">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#6366F6] text-xs font-medium tracking-widest uppercase mb-4">
            Security
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-[#FAFAFA] max-w-2xl leading-tight">
            Security is not a feature. It is the foundation.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[#A0A0A8] mt-4 max-w-xl leading-relaxed">
            Vantryx products are designed with security built in from day one — not retrofitted before a pilot.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6 border-b border-[#1E1E22]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-[#6366F6] text-xs tracking-widest uppercase mb-6">Our Approach</p>
            <div className="flex flex-col gap-6">
              {[
                ['Security by design', 'Security controls are built into the architecture from the start — not added before a demo or a pilot.'],
                ['Audit trails', 'Every action is logged with full attribution. Reports and decisions trace back to their source.'],
                ['Access control', 'Role-based access ensures every user sees only what they need to. Principle of least privilege enforced throughout.'],
                ['Encryption', 'Data is encrypted in transit and at rest. Credentials are never stored in plaintext.'],
              ].map(([title, desc], i) => (
                <div key={String(title)} className={`pb-6 ${i < 3 ? 'border-b border-[#1E1E22]' : ''}`}>
                  <p className="text-[#FAFAFA] text-sm font-semibold mb-2">{title}</p>
                  <p className="text-[#A0A0A8] text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}>
            <p className="text-[#6366F6] text-xs tracking-widest uppercase mb-6">Vulnerability Reporting</p>
            <p className="text-[#A0A0A8] text-sm leading-relaxed mb-6">
              If you discover a security vulnerability in any Vantryx product, please report it directly to our security team. We respond to all reports within 24 hours and do not take legal action against good-faith researchers.
            </p>
            <a href="mailto:willponczak@vantryx.com?subject=Security Vulnerability Report" className="inline-flex items-center gap-2 text-sm text-[#6366F6] hover:text-[#4F46E5] transition-colors font-medium">
              Report a vulnerability <ArrowRight size={14} />
            </a>

            <div className="mt-12 border border-[#1E1E22] bg-[#111113] p-6">
              <p className="text-[#52525B] text-xs uppercase tracking-widest mb-5">Our Commitment</p>
              {[
                'We will acknowledge your report within 24 hours.',
                'We will not take legal action against good-faith researchers.',
                'We will keep you informed of remediation progress.',
                'We will credit researchers who wish to be named.',
              ].map((item, i) => (
                <div key={i} className={`py-3 ${i < 3 ? 'border-b border-[#1E1E22]' : ''}`}>
                  <p className="text-[#A0A0A8] text-sm">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-3xl font-bold text-[#FAFAFA] mb-4">
            Questions about security?
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-[#A0A0A8] mb-8">
            We are happy to discuss our security posture directly with qualified government and enterprise customers.
          </motion.p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#6366F6] hover:bg-[#4F46E5] text-white font-medium transition-all hover:gap-3">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}