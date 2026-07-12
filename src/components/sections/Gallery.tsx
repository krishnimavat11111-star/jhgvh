'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { GALLERY_IMAGES } from '@/lib/constants'
import SectionHeader from '@/components/ui/SectionHeader'
import Lightbox from '@/components/ui/Lightbox'

const categories = ['All', ...Array.from(new Set(GALLERY_IMAGES.map((img) => img.category)))]

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = activeCategory === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === activeCategory)

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Our Gallery"
          subtitle="Browse through our beautiful collection of sarees, bridal wear, and Kutch handicrafts"
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-gold text-white shadow-md shadow-gold/20'
                  : 'bg-cream text-dark/60 hover:text-maroon shadow-warm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {filtered.map((image, index) => (
            <motion.button
              key={image.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
              onClick={() => setLightboxIndex(GALLERY_IMAGES.indexOf(image))}
              className="group relative aspect-square rounded-xl overflow-hidden shadow-warm card-hover"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                {image.alt}
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <Lightbox
        images={GALLERY_IMAGES}
        currentIndex={lightboxIndex || 0}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onPrev={() => setLightboxIndex((prev) => prev !== null ? (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length : 0)}
        onNext={() => setLightboxIndex((prev) => prev !== null ? (prev + 1) % GALLERY_IMAGES.length : 0)}
      />
    </section>
  )
}
