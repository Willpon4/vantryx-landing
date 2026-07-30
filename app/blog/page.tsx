import type { Metadata } from 'next'
import BlogClient from './BlogClient'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    "Writing on intelligence automation, denied environment operations, emergency response technology, and the information environment.",
}

export default function BlogPage() {
  return <BlogClient />
}
