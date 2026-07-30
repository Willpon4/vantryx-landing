'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Wifi, Globe, Shield, Network, Radio, Lock } from 'lucide-react'
import Link from 'next/link'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const }
  })
}

const scoutFeatures = [
  { icon: Wifi, label: 'Offline-First', description: 'Full report generation with no internet connection. Built for denied, degraded, and contested environments.' },
  { icon: Globe, label: 'Multilingual', description: 'Ingests and analyzes signals in Arabic, Russian, Farsi, Ukrainian, and Hebrew at the source language level.' },
  { icon: Shield, label: 'Full Provenance', description: 'Every claim traces back to the exact source post. Auditable, repeatable, defensible in any environment.' },
  { icon: Network, label: 'Knowledge Graph', description: 'Entities, events, and relationships mapped across all sources over time. Pattern detection at scale.' },
]

const relayFeatures = [
  { icon: Radio, label: 'Real-Time Awareness', description: 'Ingests signals from CAD, radio, social media, 911 transcripts, and NWS simultaneously and correlates them into a single live operational picture.' },
  { icon: Wifi, label: 'Offline Resilient', description: 'Local heuristic agents carry the pipeline when cloud agents are unavailable. Degraded brief, still operational. The pipeline never stops.' },
  { icon: Network, label: 'Multi-Agency', description: 'One common picture across fire, EMS, police, and emergency management. Built for the incident commander managing multiple agencies simultaneously.' },
  { icon: Shield, label: 'AI Briefs in 38s', description: 'Full AI synthesis from signal ingestion to finished commander brief in under 38 seconds. Measured, not claimed.' },
]

export default function Products() {
  return (
    <div className="pt-24">

      {/* ── PAGE HEADER ──────────────────────────── */}
      <section className="py-20 px-6 border-b border-[#1E1E22]">
        <div className="max-w-6xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-[#6366F6] text-xs font-medium tracking-widest uppercase mb-4"
          >
            Products
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#FAFAFA] max-w-2xl leading-tight"
          >
            Two products. One mission.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#A0A0A8] mt-4 max-w-xl leading-relaxed"
          >
            Built for operators who need intelligence in environments where existing tools stop working.
          </motion.p>
        </div>
      </section>

      {/* ── SCOUT ────────────────────────────────── */}
      <section id="scout" className="py-24 px-6 border-b border-[#1E1E22]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1  border border-[#6366F6]/30 bg-[#6366F6]/10 text-[#6366F6] text-xs font-medium mb-4"
              >
                <span className="w-1.5 h-1.5  bg-[#6366F6]" />
                Intelligence Reporting
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-4xl font-bold text-[#FAFAFA]"
              >
                SCOUT
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[#A0A0A8] mt-3 max-w-lg leading-relaxed"
              >
                An open-source signal intelligence platform that ingests signals from across the information environment and synthesizes them into finished intelligence reports — offline, in any language, with full provenance.
              </motion.p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5  border border-[#1E1E22] text-[#A0A0A8] hover:text-[#FAFAFA] hover:border-[#52525B] text-sm font-medium transition-all shrink-0"
            >
              Request Demo <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1E1E22]">
            {scoutFeatures.map((f, i) => {
              const Icon = f.icon
              return (
                <motion.div
                  key={f.label}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="bg-[#0A0A0B] p-6 hover:bg-[#111113] transition-colors"
                >
                  <div className="w-9 h-9  bg-[#6366F6]/10 border border-[#6366F6]/20 flex items-center justify-center mb-4">
                    <Icon size={16} className="text-[#6366F6]" />
                  </div>
                  <h3 className="text-[#FAFAFA] text-sm font-semibold mb-2">{f.label}</h3>
                  <p className="text-[#A0A0A8] text-xs leading-relaxed">{f.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── RELAY ────────────────────────────────── */}
      <section id="relay" className="py-24 px-6 border-b border-[#1E1E22]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1  border border-[#6366F6]/30 bg-[#6366F6]/10 text-[#6366F6] text-xs font-medium mb-4"
              >
                <span className="w-1.5 h-1.5  bg-[#6366F6] animate-pulse" />
                Edge Communications
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-4xl font-bold text-[#FAFAFA]"
              >
                RELAY
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[#A0A0A8] mt-3 max-w-lg leading-relaxed"
              >
                RELAY is a real-time situational awareness platform for emergency incident commanders. It ingests signals from CAD systems, radio traffic, 911 transcripts, social media, and weather alerts — correlates them automatically — and delivers a single live operational picture to the commander's phone. One screen. Every agency. Every incident type.              </motion.p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5  border border-[#1E1E22] text-[#A0A0A8] hover:text-[#FAFAFA] hover:border-[#52525B] text-sm font-medium transition-all shrink-0"
            >
              Request Demo <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1E1E22]">
            {relayFeatures.map((f, i) => {
              const Icon = f.icon
              return (
                <motion.div
                  key={f.label}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="bg-[#0A0A0B] p-6 hover:bg-[#111113] transition-colors"
                >
                  <div className="w-9 h-9  bg-[#6366F6]/10 border border-[#6366F6]/20 flex items-center justify-center mb-4">
                    <Icon size={16} className="text-[#6366F6]" />
                  </div>
                  <h3 className="text-[#FAFAFA] text-sm font-semibold mb-2">{f.label}</h3>
                  <p className="text-[#A0A0A8] text-xs leading-relaxed">{f.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-[#FAFAFA] mb-4"
          >
            See both products in action.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#A0A0A8] mb-8"
          >
            Request a demo and we'll walk you through SCOUT and RELAY running in a denied environment scenario.
          </motion.p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5  bg-[#6366F6] hover:bg-[#4F46E5] text-white font-medium transition-all duration-200 hover:gap-3"
          >
            Request a Demo <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}