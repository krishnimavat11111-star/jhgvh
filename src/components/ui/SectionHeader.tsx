'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
}

export default function SectionHeader({ title, subtitle, centered = true, light = false }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={cn('max-w-2xl mb-12 md:mb-16', centered && 'mx-auto text-center')}
    >
      <h2
        className={cn(
          'text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4',
          light ? 'text-white' : 'text-rose'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn('text-lg leading-relaxed', light ? 'text-white/80' : 'text-dark/70')}>
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          'w-20 h-1 mt-6 rounded-full',
          centered ? 'mx-auto' : '',
          'bg-gradient-gold'
        )}
      />
    </motion.div>
  )
}


