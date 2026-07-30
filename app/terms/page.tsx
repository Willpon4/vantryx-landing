import type { Metadata } from 'next'
import TermsClient from './TermsClient'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    "The terms governing use of the Vantryx website and services.",
}

export default function TermsPage() {
  return <TermsClient />
}
