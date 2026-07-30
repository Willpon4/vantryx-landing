import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getAllNotes, getNote, formatDate } from '@/lib/release-notes'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllNotes().map((n) => ({ slug: n.slug }))
}

export const dynamicParams = false // anything not in generateStaticParams = 404

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const note = getNote(slug)
  if (!note) return {}
  return {
    title: note.title,
    description: note.summary,
    openGraph: {
      title: note.title,
      description: note.summary,
      type: 'article',
      publishedTime: note.date,
      url: `https://vantryx.com/release-notes/${note.slug}`,
    },
  }
}

export default async function ReleaseNotePage({ params }: Props) {
  const { slug } = await params
  const note = getNote(slug)
  if (!note) notFound()

  return (
    <div className="pt-24">
      <article className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/release-notes"
            className="inline-flex items-center gap-2 text-sm text-subtle hover:text-muted transition-colors mb-10"
          >
            <ArrowLeft size={14} /> All release notes
          </Link>

          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <time dateTime={note.date} className="text-subtle text-xs tracking-wider uppercase">
              {formatDate(note.date)}
            </time>
            {note.products.map((p) => (
              <span
                key={p}
                className="text-accent text-xs font-medium tracking-wider uppercase border border-accent/30 bg-accent/10 px-2 py-0.5"
              >
                {p}
              </span>
            ))}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-10">
            {note.title}
          </h1>

          <div className="flex flex-col gap-5">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h2: (props) => <h2 className="text-foreground text-2xl font-semibold mt-8" {...props} />,
                h3: (props) => <h3 className="text-foreground text-xl font-semibold mt-6" {...props} />,
                p: (props) => <p className="text-muted leading-relaxed" {...props} />,
                a: (props) => <a className="text-accent hover:text-accent-hover underline underline-offset-4" {...props} />,
                ul: (props) => <ul className="list-disc pl-6 text-muted leading-relaxed flex flex-col gap-2" {...props} />,
                ol: (props) => <ol className="list-decimal pl-6 text-muted leading-relaxed flex flex-col gap-2" {...props} />,
                strong: (props) => <strong className="text-foreground font-semibold" {...props} />,
                code: (props) => <code className="bg-surface border border-line px-1.5 py-0.5 text-sm font-mono text-foreground" {...props} />,
                pre: (props) => <pre className="bg-surface border border-line p-4 overflow-x-auto text-sm" {...props} />,
                blockquote: (props) => <blockquote className="border-l-2 border-accent pl-4 text-muted italic" {...props} />,
                table: (props) => <table className="w-full text-sm text-muted border-collapse" {...props} />,
                th: (props) => <th className="border border-line px-3 py-2 text-left text-foreground font-semibold" {...props} />,
                td: (props) => <td className="border border-line px-3 py-2" {...props} />,
                hr: () => <hr className="border-line my-4" />,
              }}
            >
              {note.content}
            </ReactMarkdown>
          </div>
        </div>
      </article>
    </div>
  )
}
