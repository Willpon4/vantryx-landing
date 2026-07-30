import type { Metadata } from 'next'
import SecurityClient from './SecurityClient'

export const metadata: Metadata = {
  title: 'Security',
  description:
    "How Vantryx approaches security: our practices, our architecture, and how to report a vulnerability.",
}

export default function SecurityPage() {
  return <SecurityClient />
}
