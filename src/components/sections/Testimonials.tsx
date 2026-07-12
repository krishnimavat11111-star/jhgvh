'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { TESTIMONIALS, BUSINESS } from '@/lib/constants'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  const next = useCallback(() => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  const testimonial = TESTIMONIALS[current]

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  }

  const avgRating = TESTIMONIALS.reduce((sum, t) => sum + t.rating, 0) / TESTIMONIALS.length

  return (
    <section id="reviews" className="py-20 md:py-28 bg-cream relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-warm opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < Math.round(avgRating) ? 'text-gold fill-gold' : 'text-gray-300'}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-dark">{BUSINESS.rating} / 5</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-maroon mb-4">
            What Our Customers Say
          </h2>
          <p className="text-dark/60 mb-12 max-w-lg mx-auto">
            {BUSINESS.reviews} happy customers and growing — read real reviews from our valued patrons
          </p>
        </motion.div>

        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="absolute w-full"
            >
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-warm max-w-2xl mx-auto">
                <div className="w-12 h-12 rounded-full bg-gradient-gold/10 flex items-center justify-center mx-auto mb-6">
                  <Quote size={22} className="text-gold" />
                </div>
                <div className="flex items-center justify-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < testimonial.rating ? 'text-gold fill-gold' : 'text-gray-200'}
                    />
                  ))}
                </div>
                <p className="text-dark/70 leading-relaxed text-base md:text-lg mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center justify-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div className="text-left">
                    <div className="font-semibold text-maroon">{testimonial.name}</div>
                    {testimonial.location && (
                      <div className="text-xs text-dark/50">{testimonial.location}</div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="p-2.5 rounded-full bg-white shadow-warm text-maroon hover:bg-maroon hover:text-white transition-all duration-300"
            aria-label="Previous review"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-gold w-6' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="p-2.5 rounded-full bg-white shadow-warm text-maroon hover:bg-maroon hover:text-white transition-all duration-300"
            aria-label="Next review"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
