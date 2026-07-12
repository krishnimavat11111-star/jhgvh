'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ShoppingBag,
  Phone,
  Heart,
  Share2,
  Star,
  BadgeIndianRupee,
  Check,
  Truck,
  Shield,
  RotateCcw,
} from 'lucide-react'
import { PRODUCTS } from '@/lib/constants'
import { useParams } from 'next/navigation'
import ProductCard from '@/components/ui/ProductCard'

const formatPrice = (price: number) => price.toLocaleString('en-IN')

export default function ProductDetailPage() {
  const params = useParams()
  const product = PRODUCTS.find((p) => p.id === Number(params.id))
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedSize, setSelectedSize] = useState(0)

  if (!product) {
    notFound()
  }

  const images = product.images || [product.image]
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const relatedProducts = PRODUCTS
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const features = [
    { icon: Truck, label: 'Free Delivery', sub: 'On orders above ₹999' },
    { icon: Shield, label: 'Secure Shopping', sub: '100% safe checkout' },
    { icon: RotateCcw, label: 'Easy Returns', sub: '7-day return policy' },
  ]

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/products"
            className="p-2 rounded-full bg-white shadow-warm text-dark/60 hover:text-maroon transition-colors"
          >
            <ArrowLeft size={20} />
          </Link>
          <nav className="flex items-center gap-2 text-sm text-dark/40">
            <Link href="/" className="hover:text-maroon transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-maroon transition-colors">Products</Link>
            <span>/</span>
            <span className="text-dark/60">{product.name}</span>
          </nav>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-warm-lg mb-4">
              {discount > 0 && (
                <div className="absolute top-4 left-4 z-10 bg-maroon text-white text-sm font-bold px-4 py-1.5 rounded-full">
                  {discount}% OFF
                </div>
              )}
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === i ? 'border-gold shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-gold text-sm font-medium tracking-wider uppercase mb-2">
                  {product.category?.replace(/-/g, ' ')}
                </p>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-maroon mb-2">
                  {product.name}
                </h1>
              </div>
              <div className="flex gap-2">
                <button className="p-2.5 rounded-full bg-white shadow-warm text-dark/40 hover:text-rose transition-colors" aria-label="Add to wishlist">
                  <Heart size={20} />
                </button>
                <button className="p-2.5 rounded-full bg-white shadow-warm text-dark/40 hover:text-maroon transition-colors" aria-label="Share">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            {product.rating && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className={i < Math.round(product.rating || 0) ? 'text-gold fill-gold' : 'text-gray-200'} />
                  ))}
                </div>
                <span className="text-sm text-dark/60">{product.rating}</span>
                {product.reviewCount && (
                  <span className="text-sm text-dark/40">({product.reviewCount} reviews)</span>
                )}
              </div>
            )}

            <div className="flex items-baseline gap-3 mb-6">
              <span className="flex items-center gap-1 text-3xl font-bold text-dark">
                <BadgeIndianRupee size={24} className="text-maroon" />
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-dark/40 line-through">
                    ₹{formatPrice(product.originalPrice)}
                  </span>
                  <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                    Save ₹{formatPrice(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>

            <p className="text-dark/70 leading-relaxed mb-6">
              {product.description}
            </p>

            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-dark mb-3">Available Colors</h4>
                <div className="flex gap-2">
                  {product.colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor === i ? 'border-gold scale-110 shadow-md' : 'border-gray-200 hover:border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                      aria-label={`Color option ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-dark mb-3">Available Sizes</h4>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size, i) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(i)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        selectedSize === i
                          ? 'bg-maroon text-white border-maroon'
                          : 'bg-white text-dark/60 border-gray-200 hover:border-maroon'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.material && (
              <div className="grid grid-cols-2 gap-4 mb-6 p-5 bg-white rounded-xl shadow-warm">
                {product.material && (
                  <div>
                    <p className="text-xs text-dark/40">Material</p>
                    <p className="text-sm font-medium text-dark">{product.material}</p>
                  </div>
                )}
                {product.fabric && (
                  <div>
                    <p className="text-xs text-dark/40">Fabric</p>
                    <p className="text-sm font-medium text-dark">{product.fabric}</p>
                  </div>
                )}
                {product.embroidery && (
                  <div>
                    <p className="text-xs text-dark/40">Embroidery</p>
                    <p className="text-sm font-medium text-dark">{product.embroidery}</p>
                  </div>
                )}
                {product.washCare && (
                  <div>
                    <p className="text-xs text-dark/40">Wash Care</p>
                    <p className="text-sm font-medium text-dark">{product.washCare}</p>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <a
                href={`tel:+919913504135`}
                className="flex items-center justify-center gap-2 flex-1 px-8 py-4 bg-gradient-gold text-white rounded-full text-base font-semibold hover:shadow-xl hover:shadow-gold/30 transition-all duration-300"
              >
                <Phone size={20} />
                Call to Order
              </a>
              <a
                href={`https://wa.me/919913504135?text=Hi%20ARTVIEW!%20I%27m%20interested%20in%20${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 flex-1 px-8 py-4 bg-[#25D366] text-white rounded-full text-base font-semibold hover:shadow-xl hover:shadow-[#25D366]/30 transition-all duration-300"
              >
                <ShoppingBag size={20} />
                Order on WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {features.map((feature) => (
                <div key={feature.label} className="text-center p-3 bg-cream rounded-xl">
                  <feature.icon size={20} className="text-gold mx-auto mb-1" />
                  <p className="text-xs font-semibold text-dark">{feature.label}</p>
                  <p className="text-[10px] text-dark/40">{feature.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-maroon mb-8">
              Related Products
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
