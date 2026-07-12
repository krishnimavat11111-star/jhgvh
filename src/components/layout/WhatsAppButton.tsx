'use client'

import { MessageCircle } from 'lucide-react'
import { BUSINESS } from '@/lib/constants'

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${BUSINESS.whatsapp}?text=Hi%20ARTVIEW%20Handicrafts!`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-40 p-3.5 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-[#25D366]/30 transition-shadow hover:scale-105 active:scale-95"
      aria-label="Chat on WhatsApp"
      style={{
        animation: 'pulse-gold 2s infinite',
      }}
    >
      <MessageCircle size={22} />
    </a>
  )
}
