'use client'

import { motion } from 'framer-motion'

export default function BlogClient() {
  return (
    <div className="pt-24">
      <section className="py-20 px-6 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent text-xs font-medium tracking-widest uppercase mb-4">Blog</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-foreground max-w-2xl leading-tight">
            Coming soon.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-muted mt-4 max-w-xl leading-relaxed">
            We'll be publishing writing on intelligence automation, denied environment operations, emergency response technology, and the information environment. Check back soon.
          </motion.p>
        </div>
      </section>
    </div>
  )
}