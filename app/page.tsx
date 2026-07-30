'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, Wifi, Globe } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" as const }
  })
}

const features = [
  {
    icon: Wifi,
    title: 'Offline-First',
    description: 'Generates finished intelligence reports with no internet connection. Built for denied, degraded, and contested environments.'
  },
  {
    icon: Globe,
    title: 'Multilingual',
    description: 'Ingests and analyzes signals in Arabic, Russian, Farsi, Ukrainian, and Hebrew. Intelligence extraction happens in the source language.'
  },
  {
    icon: Shield,
    title: 'Full Provenance',
    description: 'Every claim in every report traces back to the exact source post. Auditable, repeatable, defensible.'
  },
]

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null)

  return (
    <>
      {/* ── HERO ─────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background video */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover motion-reduce:hidden"
        >
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
        {/* Static fallback for users with reduced-motion preference */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden motion-reduce:block bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-poster.jpg')" }}
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-[#0A0A0B]/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A0B]" />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-24">
          {/* Badge */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1.5  border border-[#6366F6]/30 bg-[#6366F6]/10 text-[#6366F6] text-xs font-medium mb-8"
          >
            <span className="w-1.5 h-1.5  bg-[#6366F6] animate-pulse" />
            Intelligence for disconnected environments
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-5xl md:text-7xl font-bold text-[#FAFAFA] leading-[1.1] tracking-tight mb-6"
          >
            Intelligence that works
            <br />
            <span className="text-[#6366F6]">where connectivity doesn't.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-lg md:text-xl text-[#A0A0A8] max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            SCOUT ingests open-source signals across any language, synthesizes them into
            finished intelligence reports, and delivers them to operators — with or without
            an internet connection.
          </motion.p>

          {/* CTA */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3  bg-[#6366F6] hover:bg-[#4F46E5] text-white font-medium transition-all duration-200 hover:gap-3"
            >
              Request a Demo
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3  border border-[#1E1E22] text-[#A0A0A8] hover:text-[#FAFAFA] hover:border-[#52525B] font-medium transition-all duration-200"
            >
              Learn More
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[#52525B] text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#52525B] to-transparent" />
        </motion.div>
      </section>

      {/* ── FEATURES ─────────────────────────────── */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section label */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[#6366F6] text-xs font-medium tracking-widest uppercase mb-4"
          >
            Built Different
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-[#FAFAFA] mb-16 max-w-xl"
          >
            Designed for environments where other tools stop working.
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-px bg-[#1E1E22]">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="bg-[#0A0A0B] p-8 hover:bg-[#111113] transition-colors"
                >
                  <div className="w-10 h-10  bg-[#6366F6]/10 border border-[#6366F6]/20 flex items-center justify-center mb-5">
                    <Icon size={18} className="text-[#6366F6]" />
                  </div>
                  <h3 className="text-[#FAFAFA] font-semibold mb-3">{feature.title}</h3>
                  <p className="text-[#A0A0A8] text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ─────────────────────────────── */}
      <section className="py-24 px-6 border-t border-[#1E1E22]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-[#FAFAFA] mb-4"
          >
            Ready to see it in action?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#A0A0A8] mb-8"
          >
            Request a demo and we'll show you SCOUT running in a denied environment.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5  bg-[#6366F6] hover:bg-[#4F46E5] text-white font-medium transition-all duration-200 hover:gap-3"
            >
              Request a Demo
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}