import type { Metadata } from 'next'
import { Playfair_Display, Poppins } from 'next/font/google'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollToTop from '@/components/layout/ScrollToTop'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import FloatingCallButton from '@/components/layout/FloatingCallButton'
import AnnouncementBar from '@/components/layout/AnnouncementBar'
import { CartProvider } from '@/context/CartContext'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://artviewhandicrafts.com'),
  title: {
    default: "ARTVIEW Handicrafts | Premium Kutch Handicrafts & Ethnic Fashion - Mandvi, Gujarat",
    template: "%s | ARTVIEW Handicrafts",
  },
  description: "Discover premium Bandhani Sarees, Lehengas, Kutchi embroidery, handmade handicrafts, and elegant ethnic wear at ARTVIEW Handicrafts in Mandvi, Kutch, Gujarat. Authentic Kutch handicrafts since 2020.",
  keywords: ['ARTVIEW Handicrafts', 'Kutch Handicrafts', 'Bandhani Sarees', 'Kutchi Embroidery', 'Mandvi Handicrafts', 'Ethnic Wear Kutch', 'Bridal Lehenga Mandvi', 'Handmade Bags Kutch', 'Kutch Saree Store', 'Traditional Wear Gujarat', 'Bandhani Print Sarees', 'Handicrafts Store Mandvi'],
  authors: [{ name: 'ARTVIEW Handicrafts' }],
  creator: 'ARTVIEW Handicrafts',
  publisher: 'ARTVIEW Handicrafts',
  formatDetection: {
    telephone: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'ARTVIEW Handicrafts',
    title: 'ARTVIEW Handicrafts | Premium Kutch Handicrafts & Ethnic Fashion',
    description: 'Discover premium Bandhani Sarees, Lehengas, Kutchi embroidery, handmade handicrafts, and elegant ethnic wear crafted with tradition and love.',
    url: 'https://artviewhandicrafts.com',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ARTVIEW Handicrafts - Premium Kutch Handicrafts',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARTVIEW Handicrafts | Mandvi, Kutch',
    description: 'Authentic Kutch Handicrafts & Ethnic Fashion - Premium Bandhani Sarees, Kutchi Embroidery & Handicrafts.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://artviewhandicrafts.com',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable}`}
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Store',
              name: 'ARTVIEW Handicrafts',
              image: 'https://artviewhandicrafts.com/og-image.jpg',
              '@id': 'https://artviewhandicrafts.com',
              url: 'https://artviewhandicrafts.com',
              telephone: '+919913504135',
              priceRange: '₹₹',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'KT Shah Road, Rameshwar Colony',
                addressLocality: 'Mandvi',
                addressRegion: 'Gujarat',
                postalCode: '370465',
                addressCountry: 'IN',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 22.83,
                longitude: 69.35,
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                  opens: '08:30',
                  closes: '20:30',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Sunday'],
                  opens: '08:30',
                  closes: '23:00',
                },
              ],
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.2',
                reviewCount: '166',
              },
              areaServed: 'Mandvi, Kutch',
              description: 'Authentic Kutch handicrafts and ethnic fashion store. Premium Bandhani Sarees, Kutchi embroidery, bridal wear, and handmade handicrafts.',
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-background">
        <CartProvider>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
          <WhatsAppButton />
          <FloatingCallButton />
        </CartProvider>
      </body>
    </html>
  )
}
