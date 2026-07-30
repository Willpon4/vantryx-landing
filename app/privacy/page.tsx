import type { Metadata } from 'next'
import PrivacyClient from './PrivacyClient'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    "How Vantryx collects, uses, and protects your information.",
}

export default function PrivacyPage() {
  return <PrivacyClient />
}
