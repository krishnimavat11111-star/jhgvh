'use client'

import { motion } from 'framer-motion'
import { Star, Award, ShoppingBag, Heart } from 'lucide-react'
import { BUSINESS } from '@/lib/constants'

const stats = [
  { icon: Star, value: BUSINESS.rating.toString(), label: 'Star Rating' },
  { icon: Award, value: BUSINESS.reviews, label: 'Happy Reviews' },
  { icon: ShoppingBag, value: '25+', label: 'Product Categories' },
  { icon: Heart, value: 'Premium', label: 'Quality Products' },
]

export default function Stats() {
  return (
    <section className="py-16 md:py-20 bg-gradient-gold relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center mx-auto mb-4">
                <stat.icon size={26} className="text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
