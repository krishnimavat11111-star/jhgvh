'use client'

import { motion } from 'framer-motion'
import {
  Truck,
  ShoppingBag,
  Package,
  Heart,
  Store,
  Palette,
  Sparkles,
  Star,
  Users,
  Gift,
  Home,
  Pen,
  Globe,
  Calendar,
} from 'lucide-react'
import { SERVICES } from '@/lib/constants'
import SectionHeader from '@/components/ui/SectionHeader'

const iconMap: Record<string, React.ElementType> = {
  Truck, ShoppingBag, Package, Heart, Store, Palette, Sparkles,
  Star, Users, Gift, Home, Pen, Globe, Calendar,
}

export default function Services() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Our Services"
          subtitle="Premium services designed to give you the best shopping experience"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] || Store
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-white rounded-2xl p-6 shadow-warm card-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold group-hover:scale-110 transition-all duration-300">
                  <Icon size={22} className="text-gold group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-base font-semibold text-maroon mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-dark/60 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
