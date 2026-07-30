import type { Metadata } from 'next'
import { getAllNotes } from '@/lib/release-notes'
import ReleaseNotesClient from './ReleaseNotesClient'

export const metadata: Metadata = {
  title: 'Release Notes',
  description:
    'What we\'ve been building across SCOUT and RELAY — new capabilities, improvements, and fixes, updated once or twice a month.',
}

export default function ReleaseNotesPage() {
  const notes = getAllNotes().map(({ content: _content, ...rest }) => rest)
  return <ReleaseNotesClient notes={notes} />
}
