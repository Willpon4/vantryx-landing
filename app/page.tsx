import type { Metadata } from 'next'
import HomeClient from './HomeClient'

export const metadata: Metadata = {
  description:
    "SCOUT ingests open-source signals in any language and delivers finished intelligence reports to operators — with or without an internet connection.",
}

export default function HomePage() {
  return <HomeClient />
}
