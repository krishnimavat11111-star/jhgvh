'use client'

import { Suspense, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ShoppingBag, ArrowLeft, Search, SlidersHorizontal, Loader2 } from 'lucide-react'
import { PRODUCTS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import ProductCard from '@/components/ui/ProductCard'

const categories = [
  { value: 'All', label: 'All Products' },
  { value: 'bandhani-sarees', label: 'Bandhani Sarees' },
  { value: 'designer-sarees', label: 'Designer Sarees' },
  { value: 'silk-sarees', label: 'Silk Sarees' },
  { value: 'bridal-sarees', label: 'Bridal Sarees' },
  { value: 'lehenga-choli', label: 'Lehenga Choli' },
  { value: 'chaniya-choli', label: 'Chaniya Choli' },
  { value: 'kurtis', label: 'Kurtis' },
  { value: 'dupattas', label: 'Dupattas' },
  { value: 'shawls', label: 'Shawls' },
  { value: 'handmade-handbags', label: 'Handmade Handbags' },
  { value: 'home-decor', label: 'Home Decor' },
  { value: 'fashion-accessories', label: 'Fashion Accessories' },
  { value: 'decorative-gift-items', label: 'Gift Items' },
  { value: 'festival-collection', label: 'Festival Collection' },
]

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
]

function ProductsContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All'
  const [activeCategory, setActiveCategory] = useState(initialCategory)
  const [sortBy, setSortBy] = useState('default')
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let result = activeCategory === 'All'
      ? [...PRODUCTS]
      : PRODUCTS.filter((p) => p.category === activeCategory)

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      )
    }

    switch (sortBy) {
      case 'newest':
        result = result.filter((p) => p.isNew)
        break
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'popular':
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
    }
    return result
  }, [activeCategory, sortBy, searchQuery])

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="p-2 rounded-full bg-white shadow-warm text-dark/60 hover:text-maroon transition-colors"
            >
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-maroon">
                Our Collection
              </h1>
              <p className="text-dark/60 mt-1">
                {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark/40" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-56 pl-9 pr-4 py-2.5 rounded-full bg-white shadow-warm text-sm text-dark focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2.5 rounded-full bg-white shadow-warm text-dark/60 hover:text-maroon transition-colors lg:hidden"
            >
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </div>

        <div className="flex gap-3 mb-8 flex-wrap">
          <div className={cn('flex flex-wrap gap-2', showFilters ? 'flex' : 'hidden lg:flex')}>
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap',
                  activeCategory === cat.value
                    ? 'bg-gradient-gold text-white shadow-md shadow-gold/20'
                    : 'bg-white text-dark/60 hover:text-maroon shadow-warm'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="ml-auto hidden lg:block">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-full bg-white shadow-warm text-sm text-dark/60 focus:outline-none focus:ring-2 focus:ring-gold/30"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-dark/40">
            <ShoppingBag size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg">No products found.</p>
            <p className="text-sm mt-2">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-cream pt-24 pb-16 flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-gold" />
      </div>
    }>
      <ProductsContent />
    </Suspense>
  )
}
