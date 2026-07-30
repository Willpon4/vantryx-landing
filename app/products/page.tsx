import type { Metadata } from 'next'
import ProductsClient from './ProductsClient'

export const metadata: Metadata = {
  title: 'Products — SCOUT & RELAY',
  description:
    "SCOUT: offline-first intelligence reporting for operators in denied environments. RELAY: real-time situational awareness for emergency incident commanders.",
}

export default function ProductsPage() {
  return <ProductsClient />
}
