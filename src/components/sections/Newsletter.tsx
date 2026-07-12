'use client'

import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'

export default function Newsletter() {
  return (
    <section className="py-16 md:py-20 bg-maroon relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(200,164,78,0.1),transparent_70%)]" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-6">
            <Mail size={28} className="text-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
            Join Our Newsletter
          </h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            Subscribe to get special offers, new collection alerts, and artisan stories from Kutch
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-3.5 rounded-full bg-white/10 backdrop-blur-sm text-white placeholder:text-white/40 border border-white/20 focus:outline-none focus:border-gold transition-colors text-sm"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gold text-maroon rounded-full font-semibold hover:bg-gold-light transition-colors text-sm whitespace-nowrap"
            >
              <Send size={16} />
              Subscribe
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
