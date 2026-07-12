'use client'

import { motion } from 'framer-motion'
import { Shield, Sparkles, Star, Award, Heart } from 'lucide-react'
import { BUSINESS } from '@/lib/constants'
import SectionHeader from '@/components/ui/SectionHeader'

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-maroon/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          title="About ARTVIEW Handicrafts"
          subtitle="Preserving the rich heritage of Kutch through premium handcrafted products"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-warm-lg">
                <img
                  src="https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=800&q=80"
                  alt="ARTVIEW Handicrafts - Kutchi Embroidery Collection"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-gold text-white rounded-2xl p-6 shadow-lg hidden md:block">
                <div className="text-3xl font-display font-bold">{BUSINESS.reviews}</div>
                <div className="text-white/80 text-sm">Happy Customers</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-maroon mb-6">
              Your Destination for Premium Kutch Handicrafts
            </h3>
            <div className="space-y-4 text-dark/70 leading-relaxed">
              <p>
                Welcome to <strong>ARTVIEW Handicrafts</strong>, your trusted destination for authentic Kutch handicrafts and ethnic fashion in Mandvi, Kutch, Gujarat. We specialize in premium Bandhani sarees, exquisite Kutchi embroidery, bridal wear, handcrafted accessories, and handmade gift items.
              </p>
              <p>
                Our mission is to preserve the rich cultural heritage of Kutch while bringing premium handcrafted products to customers across India. Every product in our collection tells a story of tradition, skill, and the artistic excellence of local Kutchi artisans.
              </p>
              <p>
                Whether you are shopping for a wedding, festival, or looking for unique handcrafted souvenirs, ARTVIEW Handicrafts offers an unparalleled selection of authentic products crafted with tradition and love.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-cream rounded-full">
                <Award size={16} className="text-maroon" />
                <span className="text-sm font-medium text-dark/70">Authentic Products</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-cream rounded-full">
                <Sparkles size={16} className="text-maroon" />
                <span className="text-sm font-medium text-dark/70">Premium Quality</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-cream rounded-full">
                <Heart size={16} className="text-maroon" />
                <span className="text-sm font-medium text-dark/70">Artisan Crafted</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
