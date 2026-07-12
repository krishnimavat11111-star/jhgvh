'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react'
import { BUSINESS } from '@/lib/constants'
import SectionHeader from '@/components/ui/SectionHeader'

export default function VisitUs() {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-maroon/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          title="Visit Our Store"
          subtitle="Come experience the finest Kutch handicrafts in Mandvi"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-warm-lg">
              <iframe
                src={BUSINESS.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${BUSINESS.name} - Location Map`}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-display font-bold text-maroon mb-6">
                Get in Touch
              </h3>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold/10 flex items-center justify-center shrink-0">
                <MapPin size={22} className="text-gold" />
              </div>
              <div>
                <h4 className="font-semibold text-dark mb-1">Address</h4>
                <p className="text-dark/60 text-sm leading-relaxed">{BUSINESS.address}</p>
                <a
                  href={BUSINESS.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-maroon text-sm font-medium mt-2 hover:underline"
                >
                  <ExternalLink size={14} />
                  Get Directions
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold/10 flex items-center justify-center shrink-0">
                <Clock size={22} className="text-gold" />
              </div>
              <div>
                <h4 className="font-semibold text-dark mb-1">Opening Hours</h4>
                <div className="text-dark/60 text-sm space-y-1">
                  <p>Monday – Saturday: {BUSINESS.hours.monSat}</p>
                  <p>Sunday: {BUSINESS.hours.sunday}</p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold/10 flex items-center justify-center shrink-0">
                <Phone size={22} className="text-gold" />
              </div>
              <div>
                <h4 className="font-semibold text-dark mb-1">Phone</h4>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="text-maroon text-sm font-medium hover:underline"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>

            <a
              href={`tel:${BUSINESS.phone}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-white rounded-full text-base font-semibold hover:shadow-xl hover:shadow-gold/30 transition-all duration-300 mt-4"
            >
              <Phone size={20} />
              Call {BUSINESS.shortName}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
