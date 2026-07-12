import Link from 'next/link'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-md">
        <h1 className="text-8xl font-display font-bold text-gradient mb-4">404</h1>
        <h2 className="text-2xl font-display font-semibold text-maroon mb-3">
          Page Not Found
        </h2>
        <p className="text-dark/60 mb-8 leading-relaxed">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. Let&apos;s get you back to shopping for beautiful Kutch handicrafts.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-gold text-white rounded-full font-semibold hover:shadow-lg hover:shadow-gold/30 transition-all duration-300"
        >
          <Home size={18} />
          Back to Home
        </Link>
      </div>
    </div>
  )
}
