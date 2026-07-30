'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function CareersClient() {
  return (
    <div className="pt-24">
      <section className="py-20 px-6 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent text-xs font-medium tracking-widest uppercase mb-4">Careers</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-foreground max-w-2xl leading-tight">
            We are not hiring right now.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-muted mt-4 max-w-xl leading-relaxed">
            But we are always interested in hearing from exceptional people — particularly those with backgrounds in intelligence analysis, special operations, emergency response, machine learning, or distributed systems.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6 border-b border-line">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-accent text-xs tracking-widest uppercase mb-4">Who We Are Looking For</p>
            <div className="flex flex-col gap-4">
              {[
                'People who have worked in or alongside special operations or emergency response and understand the real constraints of high-stakes environments.',
                'Engineers who care about correctness, provenance, and building systems that do not fail when lives depend on them.',
                'Researchers who understand the information environment — disinformation, adversarial AI, and real-time signal analysis.',
                'Anyone who thinks the gap between commercial AI tools and real operational requirements is a problem worth solving.',
              ].map((item, i) => (
                <div key={i} className="border-l-2 border-line pl-4">
                  <p className="text-muted text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="border border-line bg-surface p-8">
            <p className="text-subtle text-xs uppercase tracking-widest mb-6">Get In Touch</p>
            <p className="text-muted text-sm leading-relaxed mb-6">
              If you think you would be a fit for what we are building, send us a note. No formal application — just tell us who you are and what you would bring.
            </p>
            <a href="mailto:willponczak@vantryx.com?subject=Working at Vantryx" className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-hover transition-colors font-medium">Send us a note <ArrowRight size={14} /></a>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-3xl font-bold text-foreground mb-4">
            Interested in our products instead?
          </motion.h2>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent hover:bg-accent-hover text-white font-medium transition-all hover:gap-3">
            Request a Demo <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}