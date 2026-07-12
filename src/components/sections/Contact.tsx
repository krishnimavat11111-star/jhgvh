'use client'

import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, Star, MessageCircle } from 'lucide-react'
import { BUSINESS, STATS } from '@/lib/constants'
import SectionHeader from '@/components/ui/SectionHeader'

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-maroon/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          title="Contact Us"
          subtitle="We&apos;d love to hear from you — reach out for inquiries, bulk orders, or custom requests"
        />

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-8 shadow-warm"
          >
            <h3 className="text-2xl font-display font-bold text-maroon mb-6">
              Get In Touch
            </h3>

            <div className="space-y-6">
              <a
                href={`tel:${BUSINESS.phone}`}
                className="flex items-center gap-4 p-4 bg-cream rounded-xl hover:bg-maroon/5 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-gold/10 flex items-center justify-center group-hover:bg-gradient-gold group-hover:text-white transition-all duration-300">
                  <Phone size={20} className="text-maroon group-hover:text-white" />
                </div>
                <div>
                  <div className="text-sm text-dark/50">Call Us</div>
                  <div className="font-semibold text-dark group-hover:text-maroon transition-colors">
                    {BUSINESS.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-cream rounded-xl hover:bg-[#25D366]/5 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all duration-300">
                  <MessageCircle size={20} className="text-[#25D366] group-hover:text-white" />
                </div>
                <div>
                  <div className="text-sm text-dark/50">WhatsApp</div>
                  <div className="font-semibold text-dark group-hover:text-[#25D366] transition-colors">
                    Chat with Us
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-cream rounded-xl">
                <div className="w-12 h-12 rounded-full bg-gradient-gold/10 flex items-center justify-center">
                  <MapPin size={20} className="text-gold" />
                </div>
                <div>
                  <div className="text-sm text-dark/50">Address</div>
                  <div className="font-semibold text-dark text-sm">
                    {BUSINESS.addressShort}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-cream rounded-xl">
                <div className="w-12 h-12 rounded-full bg-gradient-gold/10 flex items-center justify-center">
                  <Clock size={20} className="text-gold" />
                </div>
                <div>
                  <div className="text-sm text-dark/50">Hours</div>
                  <div className="font-semibold text-dark text-sm">
                    Mon–Sat: {BUSINESS.hours.monSat}
                  </div>
                  <div className="text-sm text-dark/60">
                    Sun: {BUSINESS.hours.sunday}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-gold rounded-2xl p-8 text-white"
          >
            <div className="flex items-center gap-2 mb-2">
              <Star size={18} className="fill-white" />
              <span className="font-semibold">{BUSINESS.rating} / 5</span>
            </div>
            <h3 className="text-2xl font-display font-bold mb-2">
              Why Shop With Us?
            </h3>
            <p className="text-white/80 mb-8 text-sm leading-relaxed">
              With {BUSINESS.reviews} happy reviews, we are the most trusted destination for authentic Kutch handicrafts in Mandvi.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold">{stat.value}</div>
                  <div className="text-white/70 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            <a
              href={`tel:${BUSINESS.phone}`}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 px-6 py-4 bg-white text-maroon rounded-full text-base font-semibold hover:shadow-lg transition-all duration-300"
            >
              <Phone size={18} />
              Call & Shop Now
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
