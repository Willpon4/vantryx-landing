import type { Metadata } from 'next'
import CareersClient from './CareersClient'

export const metadata: Metadata = {
  title: 'Careers',
  description:
    "Join Vantryx. We hire exceptional people with backgrounds in intelligence analysis, special operations, emergency response, machine learning, and distributed systems.",
}

export default function CareersPage() {
  return <CareersClient />
}
