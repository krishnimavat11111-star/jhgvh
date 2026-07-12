'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  BadgeIndianRupee,
  Phone,
  ShoppingCart,
  Heart,
} from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { BUSINESS } from '@/lib/constants'

const formatPrice = (price: number) => price.toLocaleString('en-IN')

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-4 pt-24">
        <div className="text-center max-w-md">
          <ShoppingCart size={64} className="mx-auto mb-6 text-dark/20" />
          <h1 className="text-3xl font-display font-bold text-maroon mb-3">Your Cart is Empty</h1>
          <p className="text-dark/60 mb-8">
            Looks like you haven&apos;t added anything yet. Browse our collection and find something special!
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-gold text-white rounded-full font-semibold hover:shadow-lg transition-all"
          >
            <ShoppingBag size={18} />
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link
              href="/products"
              className="p-2 rounded-full bg-white shadow-warm text-dark/60 hover:text-maroon transition-colors"
            >
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-maroon">
                Shopping Cart
              </h1>
              <p className="text-dark/60 mt-1">
                {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
              </p>
            </div>
          </div>
          <button
            onClick={clearCart}
            className="text-sm text-dark/40 hover:text-maroon transition-colors flex items-center gap-1.5"
          >
            <Trash2 size={14} />
            Clear All
          </button>
        </div>

        <div className="space-y-4 mb-8">
          {items.map((item, index) => (
            <motion.div
              key={item.product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white rounded-2xl p-4 md:p-6 shadow-warm flex gap-4 md:gap-6"
            >
              <Link href={`/products/${item.product.id}`} className="shrink-0">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Link>

              <div className="flex-1 min-w-0">
                <Link href={`/products/${item.product.id}`}>
                  <h3 className="font-semibold text-maroon hover:underline">
                    {item.product.name}
                  </h3>
                </Link>
                <p className="text-xs text-dark/50 mt-0.5 capitalize">{item.product.category?.replace(/-/g, ' ')}</p>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="p-1.5 md:p-2 hover:bg-cream transition-colors text-dark/60 hover:text-maroon"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 md:w-10 text-center text-sm font-semibold text-dark">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="p-1.5 md:p-2 hover:bg-cream transition-colors text-dark/60 hover:text-maroon"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="flex items-center gap-0.5 text-lg font-bold text-dark">
                        <BadgeIndianRupee size={16} className="text-maroon" />
                        {formatPrice(item.product.price * item.quantity)}
                      </div>
                      {item.product.originalPrice && (
                        <div className="text-xs text-dark/40 line-through">
                          ₹{formatPrice(item.product.originalPrice * item.quantity)}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="p-2 text-dark/30 hover:text-maroon transition-colors"
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-warm">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-dark/60">
              <span>Subtotal ({totalItems} items)</span>
              <span className="flex items-center gap-0.5 font-semibold text-dark">
                <BadgeIndianRupee size={16} className="text-maroon" />
                {formatPrice(totalPrice)}
              </span>
            </div>
            <div className="flex justify-between text-dark/60">
              <span>Delivery</span>
              <span className="text-emerald-600 font-medium">Free</span>
            </div>
            <div className="border-t border-gray-100 pt-3 flex justify-between text-lg">
              <span className="font-semibold text-dark">Total</span>
              <span className="flex items-center gap-0.5 font-bold text-dark text-xl">
                <BadgeIndianRupee size={20} className="text-maroon" />
                {formatPrice(totalPrice)}
              </span>
            </div>
          </div>

          <a
            href={`tel:${BUSINESS.phone}`}
            className="flex items-center justify-center gap-2 w-full px-8 py-4 bg-gradient-gold text-white rounded-full text-base font-semibold hover:shadow-xl hover:shadow-gold/30 transition-all duration-300"
          >
            <Phone size={20} />
            Call to Place Order
          </a>
          <p className="text-xs text-dark/40 text-center mt-3">
            Call us to confirm availability and place your order. We accept phone orders.
          </p>
        </div>
      </div>
    </div>
  )
}
