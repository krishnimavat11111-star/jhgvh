'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface AnimatedCounterProps {
  value: string
  label: string
}

export default function AnimatedCounter({ value, label }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [displayValue, setDisplayValue] = useState('0')

  useEffect(() => {
    if (!isInView) return

    const numericValue = value.replace(/[^0-9]/g, '')
    const suffix = value.replace(/[0-9]/g, '')
    const target = parseInt(numericValue, 10)

    if (isNaN(target)) {
      setDisplayValue(value)
      return
    }

    let current = 0
    const steps = 40
    const increment = target / steps
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(current) + suffix)
      }
    }, 40)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">
        {displayValue}
      </div>
      <div className="text-sm md:text-base text-dark/70 font-medium">
        {label}
      </div>
    </motion.div>
  )
}
