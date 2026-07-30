'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import SubscribeForm from '@/components/SubscribeForm'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const }
  })
}

const values = [
  {
    label: 'Operator-First',
    description: 'Every decision starts with the person in the field — the incident commander, the analyst, the operator. If it does not work under pressure, it does not ship.'
  },
  {
    label: 'Honest Intelligence',
    description: 'Every claim traces back to a source. We build for accountability. Confidence scores, provenance chains, and audit trails are not optional.'
  },
  {
    label: 'Resilience by Design',
    description: 'Connectivity is a variable, not a guarantee. We build systems that degrade gracefully and keep working when infrastructure fails.'
  },
  {
    label: 'Built to Last',
    description: 'We are building for the next 20 years. Short-term hacks and technical debt are not acceptable in systems that people depend on when it matters most.'
  },
]

export default function AboutClient() {
  return (
    <div className="pt-24">

      <section className="py-20 px-6 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent text-xs font-medium tracking-widest uppercase mb-4">About</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-foreground max-w-2xl leading-tight">
            We build intelligence infrastructure for the people others design around.
          </motion.h1>
        </div>
      </section>

      <section className="py-24 px-6 border-b border-line">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-accent text-xs font-medium tracking-widest uppercase mb-4">Mission</p>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight mb-6">
              Intelligence that works when it has to.
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              Vantryx was founded on a simple observation: the people who need intelligence the most — incident commanders managing multi-agency emergencies, operators in denied environments, analysts under time pressure — are the people that existing tools were not designed for.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              Most AI tools assume a desk, a stable internet connection, and time to review outputs carefully. The people we build for have none of those things. They need accurate, synthesized, actionable intelligence in seconds — not minutes — and they need it to work regardless of what the network is doing.
            </p>
            <p className="text-muted leading-relaxed">
              We build the infrastructure that makes that possible.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="flex flex-col gap-6">
            <p className="text-accent text-xs font-medium tracking-widest uppercase mb-2">The Problem We Solve</p>
            {[
              'Too many signals. Too little time. No single picture.',
              'AI tools that stop working the moment connectivity degrades.',
              'No provenance — decision makers cannot verify what they are acting on.',
              'Systems built for analysts at desks, not commanders in the field.',
              'Information environments being actively poisoned with AI-generated disinformation.',
            ].map((item, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex items-start gap-4 border-l-2 border-line pl-4">
                <p className="text-muted text-sm leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-accent text-xs font-medium tracking-widest uppercase mb-4">Principles</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-3xl font-bold text-foreground mb-16">
            How we build.
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-px bg-line">
            {values.map((v, i) => (
              <motion.div key={v.label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-background p-8 hover:bg-surface transition-colors">
                <h3 className="text-foreground font-semibold mb-3">{v.label}</h3>
                <p className="text-muted text-sm leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 border-t border-line">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-accent text-xs font-medium tracking-widest uppercase mb-4">
            Stay in the loop
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-3xl font-bold text-foreground mb-4">
            Follow what we ship.
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-muted mb-8 max-w-lg">
            Release notes in your inbox once or twice a month. No marketing blasts, one-click unsubscribe.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <SubscribeForm />
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-3xl font-bold text-foreground mb-4">
            See what we are building.
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-muted mb-8">
            Request a demo and we will walk you through both products.
          </motion.p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent hover:bg-accent-hover text-white font-medium transition-all hover:gap-3">
            Request a Demo <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}