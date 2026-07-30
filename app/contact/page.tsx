import type { Metadata } from 'next'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: 'Request a Demo',
  description:
    "Request a live demo of SCOUT and RELAY running in a denied environment scenario. We respond within 24 hours.",
}

export default function ContactPage() {
  return <ContactClient />
}
