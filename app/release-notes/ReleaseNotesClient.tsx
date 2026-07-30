'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Rss, ArrowRight } from 'lucide-react'
import SubscribeForm from '@/components/SubscribeForm'
import { formatDate, type Product } from '@/lib/release-notes-shared'

import type { ReleaseNoteMeta as NoteMeta } from '@/lib/release-notes-shared'

const FILTERS = ['All', 'SCOUT', 'RELAY', 'Platform'] as const

export default function ReleaseNotesClient({ notes }: { notes: NoteMeta[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const visible =
    filter === 'All' ? notes : notes.filter((n) => n.products.includes(filter as Product))

  return (
    <div className="pt-24">
      <section className="py-20 px-6 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-accent text-xs font-medium tracking-widest uppercase mb-4">
            Release Notes
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-foreground max-w-2xl leading-tight">
            What we&apos;re building.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-muted mt-4 max-w-lg leading-relaxed">
            New capabilities, improvements, and fixes across SCOUT and RELAY — updated
            once or twice a month.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-8">
            <SubscribeForm />
            <a
              href="/release-notes/feed.xml"
              className="inline-flex items-center gap-2 mt-4 text-sm text-subtle hover:text-muted transition-colors"
            >
              <Rss size={14} /> Or subscribe via RSS
            </a>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Product filter */}
          <div className="flex gap-2 mb-12 flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 text-xs font-medium tracking-wider uppercase border transition-colors ${
                  filter === f
                    ? 'border-accent text-accent bg-accent/10'
                    : 'border-line text-subtle hover:text-muted hover:border-subtle'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="text-subtle text-sm">No release notes yet for this filter.</p>
          ) : (
            <div className="flex flex-col">
              {visible.map((note, i) => (
                <motion.div
                  key={note.slug}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
                  className="border-b border-line py-8 first:pt-0"
                >
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <time dateTime={note.date} className="text-subtle text-xs tracking-wider uppercase">
                      {formatDate(note.date)}
                    </time>
                    {note.products.map((p) => (
                      <span key={p} className="text-accent text-xs font-medium tracking-wider uppercase border border-accent/30 bg-accent/10 px-2 py-0.5">
                        {p}
                      </span>
                    ))}
                  </div>
                  <Link href={`/release-notes/${note.slug}`} className="group">
                    <h2 className="text-foreground text-xl font-semibold group-hover:text-accent transition-colors">
                      {note.title}
                    </h2>
                  </Link>
                  <p className="text-muted text-sm leading-relaxed mt-2 max-w-2xl">{note.summary}</p>
                  <Link
                    href={`/release-notes/${note.slug}`}
                    className="inline-flex items-center gap-2 mt-3 text-sm text-accent hover:text-accent-hover font-medium transition-colors"
                  >
                    Read more <ArrowRight size={14} />
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
