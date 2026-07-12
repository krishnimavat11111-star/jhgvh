'use client'

import { Phone } from 'lucide-react'
import { BUSINESS } from '@/lib/constants'

export default function FloatingCallButton() {
  return (
    <a
      href={`tel:${BUSINESS.phone}`}
      className="fixed bottom-6 right-20 z-40 lg:hidden p-3.5 rounded-full bg-gradient-gold text-white shadow-lg hover:scale-105 active:scale-95 transition-transform"
      aria-label={`Call ${BUSINESS.name}`}
    >
      <Phone size={22} />
    </a>
  )
}
