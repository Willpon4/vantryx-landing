'use client'

import { motion } from 'framer-motion'

export default function Privacy() {
  return (
    <div className="pt-24">
      <section className="py-20 px-6 border-b border-[#1E1E22]">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#6366F6] text-xs font-medium tracking-widest uppercase mb-4">Legal</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-[#FAFAFA] leading-tight">
            Privacy Policy
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-[#52525B] text-sm mt-4">
            Last updated: April 2026
          </motion.p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex flex-col gap-10">
            {[
              {
                title: '1. Information We Collect',
                content: 'When you submit a demo request or contact form on vantryx.com, we collect your name, email address, organization, and role. We do not collect any data beyond what you explicitly provide. We do not use tracking cookies, analytics platforms, or third-party advertising on this site.'
              },
              {
                title: '2. How We Use Your Information',
                content: 'Information you provide is used solely to respond to your inquiry or demo request. We do not sell, rent, or share your information with third parties. Your information is not used for marketing purposes without your explicit consent.'
              },
              {
                title: '3. Data Storage',
                content: 'Form submissions are transmitted via encrypted connection and stored securely. We retain contact information only as long as necessary to respond to your inquiry. You may request deletion of your data at any time by emailing willponczak@vantryx.com.'
              },
              {
                title: '4. Security',
                content: 'We implement reasonable technical and organizational measures to protect information you provide. All data is transmitted over HTTPS. We do not store payment information.'
              },
              {
                title: '5. Contact',
                content: 'For any privacy-related questions or requests, contact us at willponczak@vantryx.com. We will respond within 48 hours.'
              },
            ].map(({ title, content }) => (
              <div key={title} className="border-t border-[#1E1E22] pt-8">
                <h2 className="text-[#FAFAFA] font-semibold mb-3">{title}</h2>
                <p className="text-[#A0A0A8] text-sm leading-relaxed">{content}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}