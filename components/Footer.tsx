import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="border-t border-[#1E1E22] bg-[#0A0A0B]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4 max-w-xs">
            <div className="flex items-center gap-2.5">
              <Image src="/images/vantryx-logo.png" alt="Vantryx" width={22} height={22} className="opacity-90" />
              <span className="text-[#FAFAFA] text-sm font-semibold tracking-wide">VANTRYX</span>
            </div>
            <p className="text-[#52525B] text-xs leading-relaxed">
              Intelligence that works where connectivity doesn't.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-3">
              <p className="text-[#FAFAFA] text-xs font-semibold tracking-wider uppercase">Company</p>
              <Link href="/about" className="text-xs text-[#52525B] hover:text-[#A0A0A8] transition-colors">About</Link>
              <Link href="/careers" className="text-xs text-[#52525B] hover:text-[#A0A0A8] transition-colors">Careers</Link>
              <Link href="/contact" className="text-xs text-[#52525B] hover:text-[#A0A0A8] transition-colors">Contact</Link>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-[#FAFAFA] text-xs font-semibold tracking-wider uppercase">Products</p>
              <Link href="/products#scout" className="text-xs text-[#52525B] hover:text-[#A0A0A8] transition-colors">SCOUT</Link>
              <Link href="/products#relay" className="text-xs text-[#52525B] hover:text-[#A0A0A8] transition-colors">RELAY</Link>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-[#FAFAFA] text-xs font-semibold tracking-wider uppercase">Legal</p>
              <Link href="/privacy" className="text-xs text-[#52525B] hover:text-[#A0A0A8] transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="text-xs text-[#52525B] hover:text-[#A0A0A8] transition-colors">Terms of Service</Link>
              <Link href="/security" className="text-xs text-[#52525B] hover:text-[#A0A0A8] transition-colors">Security</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1E1E22] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#52525B]">© 2026 Vantryx Inc. All rights reserved.</p>
          <p className="text-xs text-[#52525B]">Built for operators. Designed for the edge.</p>
        </div>
      </div>
    </footer>
  )
}