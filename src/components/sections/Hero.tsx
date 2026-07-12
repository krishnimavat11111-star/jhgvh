'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ShoppingBag, Phone, Star, ChevronRight, MapPin } from 'lucide-react'
import { BUSINESS } from '@/lib/constants'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1583391733956-6c78276447f1?w=1920&q=80"
          alt="ARTVIEW Handicrafts - Premium Kutch Handicrafts and Ethnic Wear"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-maroon/90 via-maroon/70 to-maroon/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm mb-8 border border-white/10">
              <Star size={14} className="text-gold fill-gold" />
              <span>
                {BUSINESS.rating} / 5 &bull; {BUSINESS.reviews} Google Reviews
              </span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-gold font-display text-lg md:text-xl tracking-widest uppercase mb-2"
          >
            Welcome to
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-4"
          >
            {BUSINESS.shortName}{' '}
            <span className="text-gold block sm:inline">Handicrafts</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl md:text-2xl text-white/80 max-w-xl mb-3 font-display"
          >
            {BUSINESS.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-base md:text-lg text-white/60 max-w-xl mb-10 leading-relaxed"
          >
            {BUSINESS.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/products"
              className="group inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-gold text-white rounded-full text-base font-semibold hover:shadow-xl hover:shadow-gold/30 transition-all duration-300 active:scale-[0.98]"
            >
              <ShoppingBag size={20} className="group-hover:rotate-[-8deg] transition-transform" />
              Shop Now
            </Link>
            <Link
              href="/#categories"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-full text-base font-semibold hover:bg-white/20 transition-all duration-300"
            >
              Explore Collection
              <ChevronRight size={18} />
            </Link>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-maroon text-white border border-maroon/30 rounded-full text-base font-semibold hover:bg-maroon/80 transition-all duration-300"
            >
              <Phone size={20} />
              Call Now
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-white/10"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <Star size={18} className="text-gold fill-gold" />
              </div>
              <div>
                <div className="text-white font-display font-bold text-sm">{BUSINESS.rating} Rating</div>
                <div className="text-white/50 text-xs">{BUSINESS.reviews} Reviews</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <MapPin size={18} className="text-gold" />
              </div>
              <div>
                <div className="text-white font-display font-bold text-sm">Mandvi, Kutch</div>
                <div className="text-white/50 text-xs">Gujarat, India</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  )
}
