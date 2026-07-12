'use client'

import { X, Sparkles } from 'lucide-react'
import { useState } from 'react'

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-maroon text-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-2">
        <Sparkles size={14} className="text-gold shrink-0" />
        <p className="text-center">
          <span className="font-semibold text-gold">Free Shipping</span> on orders above ₹999 | 
          <span className="font-semibold text-gold"> Festival Special</span> - Extra 10% Off
        </p>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-3 p-1 hover:bg-white/10 rounded-full transition-colors"
          aria-label="Close announcement"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  )
}
