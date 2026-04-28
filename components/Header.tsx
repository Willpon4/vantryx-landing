'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#1E1E22] bg-[#0A0A0B]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <Image
            src="/images/vantryx-logo.png"
            alt="Vantryx"
            width={28}
            height={28}
            className="opacity-90 group-hover:opacity-100 transition-opacity"
          />
          <span className="text-[#FAFAFA] font-semibold tracking-wide text-sm">
            VANTRYX
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/products" className="text-sm text-[#A0A0A8] hover:text-[#FAFAFA] transition-colors">
            Products
          </Link>
          <Link href="/about" className="text-sm text-[#A0A0A8] hover:text-[#FAFAFA] transition-colors">
            About
          </Link>
          <Link href="/security" className="text-sm text-[#A0A0A8] hover:text-[#FAFAFA] transition-colors">
            Security
          </Link>
          <Link
            href="/contact"
            className="text-sm px-4 py-2  bg-[#6366F6] hover:bg-[#4F46E5] text-white font-medium transition-colors">
            Request Demo
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#A0A0A8] hover:text-[#FAFAFA]"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden border-t border-[#1E1E22] bg-[#0A0A0B] px-6 py-4 flex flex-col gap-4">
          <Link href="/products" className="text-sm text-[#A0A0A8]" onClick={() => setOpen(false)}>
            Products
          </Link>
          <Link href="/about" className="text-sm text-[#A0A0A8]" onClick={() => setOpen(false)}>
            About
          </Link>
          <Link href="/security" className="text-sm text-[#A0A0A8]" onClick={() => setOpen(false)}>
            Security
          </Link>
          <Link
            href="/contact"
            className="text-sm px-4 py-2  bg-[#6366F6] text-white font-medium text-center"
            onClick={() => setOpen(false)}
          >
            Request Demo
          </Link>
        </div>
      )}
    </header>
  )
}