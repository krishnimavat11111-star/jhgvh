'use client'

import { motion } from 'framer-motion'
import {
  Award,
  Palette,
  Truck,
  Package,
  Sparkles,
  Heart,
  Store,
  Users,
  Layers,
  BadgeIndianRupee,
  MapPin,
  Star,
  Calendar,
  Shield,
} from 'lucide-react'
import { WHY_CHOOSE_US } from '@/lib/constants'
import SectionHeader from '@/components/ui/SectionHeader'

const iconMap: Record<string, React.ElementType> = {
  Award, Palette, Truck, Package, Sparkles, Heart, Store, Users,
  Layers, BadgeIndianRupee, MapPin, Star, Calendar, Shield,
}

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Why Choose ARTVIEW"
          subtitle="Discover what makes us the most trusted name for Kutch handicrafts in Mandvi"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = iconMap[item.icon] || Heart
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-white rounded-2xl p-6 md:p-7 shadow-warm card-hover"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-gold/10 flex items-center justify-center mb-5 group-hover:bg-gradient-gold group-hover:scale-110 transition-all duration-300">
                  <Icon
                    size={26}
                    className="text-gold group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <h3 className="text-lg font-semibold text-maroon mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-dark/60 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
