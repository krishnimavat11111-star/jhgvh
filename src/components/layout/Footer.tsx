'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Heart,
  Camera,
  Globe,
  Play,
} from 'lucide-react'
import { BUSINESS } from '@/lib/constants'

const socialLinks = [
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: Globe, href: '#', label: 'Facebook' },
  { icon: Play, href: '#', label: 'YouTube' },
]

const categories = [
  'Bandhani Sarees',
  'Designer Sarees',
  'Silk Sarees',
  'Bridal Lehenga',
  'Kutchi Embroidery',
  'Handmade Handbags',
  'Home Decor',
  'Fashion Accessories',
]

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop All', href: '/products' },
  { label: 'About Us', href: '/#about' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'Contact', href: '/#contact' },
]

export default function Footer() {
  const scrollToSection = (href: string) => {
    const id = href.replace('/#', '').replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-dark text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                <span className="text-white font-display font-bold">A</span>
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-gold leading-tight">
                  {BUSINESS.shortName}
                </h3>
                <p className="text-[10px] text-gold/60 tracking-widest uppercase">Handicrafts</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Premium Kutch handicrafts and ethnic fashion store in Mandvi. Discover authentic Bandhani sarees, Kutchi embroidery, bridal wear, and handmade handicrafts crafted with tradition and love.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-gold hover:text-white transition-all duration-300"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-base font-semibold mb-5 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('/#') || link.href.startsWith('#') ? (
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-white/50 hover:text-gold text-sm transition-colors flex items-center gap-1"
                    >
                      <ExternalLink size={12} />
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-white/50 hover:text-gold text-sm transition-colors flex items-center gap-1"
                    >
                      <ExternalLink size={12} />
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-base font-semibold mb-5 text-white">Categories</h4>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/products?category=${cat.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-white/50 hover:text-gold text-sm transition-colors flex items-center gap-1"
                  >
                    <ExternalLink size={12} />
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-base font-semibold mb-5 text-white">Contact Info</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="flex items-start gap-3 text-white/50 hover:text-gold text-sm transition-colors"
                >
                  <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-start gap-3 text-white/50 hover:text-gold text-sm transition-colors"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/50 text-sm">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>{BUSINESS.address}</span>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/50 text-sm">
                  <Clock size={16} className="mt-0.5 shrink-0 text-gold" />
                  <div>
                    <p className="text-white/70 text-xs mb-1">{BUSINESS.hoursNote}</p>
                    <p className="text-xs">Mon–Sat: {BUSINESS.hours.monSat}</p>
                    <p className="text-xs">Sunday: {BUSINESS.hours.sunday}</p>
                  </div>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <p>&copy; {new Date().getFullYear()} {BUSINESS.shortName} Handicrafts. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <Heart size={12} className="text-gold" /> in Kutch, Gujarat
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
