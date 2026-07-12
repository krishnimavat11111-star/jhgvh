'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Heart, Star, BadgeIndianRupee } from 'lucide-react'
import type { Product } from '@/types'
import Button from './Button'

const formatPrice = (price: number) =>
  price.toLocaleString('en-IN')

interface ProductCardProps {
  product: Product
  index: number
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <div className="group bg-white rounded-2xl overflow-hidden shadow-warm card-hover relative">
        {(product.isNew || product.isBestSeller) && (
          <div className={`absolute top-3 left-3 z-10 text-xs font-bold px-3 py-1 rounded-full ${
            product.isNew ? 'bg-emerald-600 text-white' : 'bg-gold text-white'
          }`}>
            {product.isNew ? 'NEW' : 'BEST SELLER'}
          </div>
        )}

        {discount > 0 && !product.isNew && (
          <div className="absolute top-3 right-3 z-10 bg-maroon text-white text-xs font-bold px-3 py-1 rounded-full">
            {discount}% OFF
          </div>
        )}

        <button
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white hover:text-rose text-dark/40"
          aria-label="Add to wishlist"
          onClick={(e) => e.preventDefault()}
        >
          <Heart size={16} />
        </button>

        <Link href={`/products/${product.id}`} className="block">
          <div className="image-zoom aspect-[4/3] relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </Link>

        <div className="p-5">
          <Link href={`/products/${product.id}`}>
            <h3 className="text-base font-semibold text-maroon mb-1 hover:underline line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-dark/50 mb-2 capitalize">{product.category?.replace(/-/g, ' ')}</p>

          {product.rating && (
            <div className="flex items-center gap-1 mb-2">
              <Star size={12} className="text-gold fill-gold" />
              <span className="text-xs text-dark/60">{product.rating}</span>
              {product.reviewCount && (
                <span className="text-xs text-dark/40">({product.reviewCount})</span>
              )}
            </div>
          )}

          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1 mb-3">
              {product.colors.slice(0, 4).map((color, i) => (
                <div
                  key={i}
                  className="w-3.5 h-3.5 rounded-full border border-gray-200"
                  style={{ backgroundColor: color }}
                  title={`Color option ${i + 1}`}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-[10px] text-dark/40">+{product.colors.length - 4}</span>
              )}
            </div>
          )}

          <div className="flex items-baseline gap-2 mb-4">
            <span className="flex items-center gap-0.5 text-lg font-bold text-dark">
              <BadgeIndianRupee size={16} className="text-maroon" />
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-dark/40 line-through">
                ₹{formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="primary"
              href={`/products/${product.id}`}
              className="flex-1"
            >
              View Details
            </Button>
            <Button
              size="sm"
              variant="secondary"
              href={`tel:+919913504135`}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="px-3"
              aria-label="Call to order"
            >
              <BadgeIndianRupee size={14} />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
