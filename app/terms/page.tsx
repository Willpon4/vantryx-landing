'use client'

import { motion } from 'framer-motion'

export default function Terms() {
  return (
    <div className="pt-24">
      <section className="py-20 px-6 border-b border-[#1E1E22]">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#6366F6] text-xs font-medium tracking-widest uppercase mb-4">Legal</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-[#FAFAFA] leading-tight">
            Terms of Service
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
                title: '1. Acceptance of Terms',
                content: 'By accessing vantryx.com, you agree to these terms. If you do not agree, do not use this site. These terms apply to all visitors and users of the site.'
              },
              {
                title: '2. Use of This Site',
                content: 'This site is provided for informational purposes. You may not use this site for any unlawful purpose or in any way that could damage, disable, or impair the site. You may not attempt to gain unauthorized access to any portion of this site.'
              },
              {
                title: '3. Intellectual Property',
                content: 'All content on this site — including text, graphics, logos, and software — is the property of Vantryx Inc. and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without explicit written permission.'
              },
              {
                title: '4. Products and Services',
                content: 'Access to Vantryx products (SCOUT, RELAY) is subject to separate agreements. Nothing on this site constitutes an offer or contract for access to those products. Availability of products may be restricted by jurisdiction.'
              },
              {
                title: '5. Disclaimer of Warranties',
                content: 'This site is provided "as is" without warranties of any kind, express or implied. Vantryx does not warrant that the site will be uninterrupted, error-free, or free of harmful components.'
              },
              {
                title: '6. Limitation of Liability',
                content: 'To the maximum extent permitted by law, Vantryx shall not be liable for any indirect, incidental, or consequential damages arising from your use of this site.'
              },
              {
                title: '7. Changes to Terms',
                content: 'We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated date. Continued use of the site after changes constitutes acceptance of the new terms.'
              },
              {
                title: '8. Contact',
                content: 'For questions about these terms, contact us at abbibrinson@vantryx.com.'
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