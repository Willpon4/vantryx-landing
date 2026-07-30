import type { Metadata } from 'next'
import AboutClient from './AboutClient'

export const metadata: Metadata = {
  title: 'About',
  description:
    "Vantryx builds intelligence tools that work where connectivity doesn't — for operators at the edge and first responders in the field.",
}

export default function AboutPage() {
  return <AboutClient />
}
