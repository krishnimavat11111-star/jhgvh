'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, ShoppingCart, Search, Heart, User } from 'lucide-react'
import { BUSINESS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { useCart } from '@/context/CartContext'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/products' },
  { label: 'About', href: '/#about' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { totalItems } = useCart()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      <header
        className={cn(
          'fixed top-10 left-0 right-0 z-40 transition-all duration-300',
          scrolled ? 'glass shadow-warm' : 'bg-transparent'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" role="navigation" aria-label="Main navigation">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">A</span>
              </div>
              <div>
                <span className="text-lg md:text-xl font-display font-bold text-maroon tracking-tight block leading-tight">
                  ARTVIEW
                </span>
                <span className="text-[10px] md:text-xs text-gold font-medium tracking-widest uppercase hidden md:block">
                  Handicrafts
                </span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'text-sm font-medium transition-colors relative group',
                      isActive ? 'text-maroon' : 'text-dark/70 hover:text-maroon'
                    )}
                  >
                    {link.label}
                    <span className={cn(
                      'absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-300',
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    )} />
                  </Link>
                )
              })}
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <button
                className="p-2.5 text-dark/60 hover:text-maroon transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <button
                className="p-2.5 text-dark/60 hover:text-maroon transition-colors"
                aria-label="Wishlist"
              >
                <Heart size={20} />
              </button>
              <Link
                href="/cart"
                className="relative p-2.5 text-dark/60 hover:text-maroon transition-colors"
                aria-label={`Cart with ${totalItems} items`}
              >
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-maroon text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-gold text-white rounded-full text-sm font-medium hover:shadow-lg hover:shadow-gold/30 transition-all duration-300 ml-2"
                aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phone}`}
              >
                <Phone size={16} />
                Call Now
              </a>
            </div>

            <div className="flex lg:hidden items-center gap-2">
              <Link
                href="/cart"
                className="relative p-2 text-maroon"
                aria-label={`Cart with ${totalItems} items`}
              >
                <ShoppingCart size={22} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-maroon text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-maroon hover:bg-maroon/5 rounded-lg transition-colors"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-2xl"
            >
              <div className="flex flex-col pt-20 px-6 gap-2">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          'flex items-center justify-between py-3 px-4 rounded-xl transition-all',
                          isActive
                            ? 'text-maroon bg-cream font-medium'
                            : 'text-dark/80 hover:text-maroon hover:bg-cream'
                        )}
                      >
                        {link.label}
                        {link.href === '/cart' && totalItems > 0 && (
                          <span className="w-5 h-5 bg-maroon text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                            {totalItems > 9 ? '9+' : totalItems}
                          </span>
                        )}
                      </Link>
                    </motion.div>
                  )
                })}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                  className="mt-4 space-y-2"
                >
                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="flex items-center justify-center gap-2 py-3.5 bg-gradient-gold text-white rounded-full text-base font-medium"
                  >
                    <Phone size={18} />
                    Call Now
                  </a>
                  <Link
                    href="/products"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 py-3.5 bg-maroon text-white rounded-full text-base font-medium"
                  >
                    <Search size={18} />
                    Browse Products
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
