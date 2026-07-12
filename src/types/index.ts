export interface NavLink {
  label: string
  href: string
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  images?: string[]
  category: string
  rating?: number
  reviewCount?: number
  colors?: string[]
  sizes?: string[]
  material?: string
  fabric?: string
  embroidery?: string
  washCare?: string
  isNew?: boolean
  isBestSeller?: boolean
}

export interface Testimonial {
  id: number
  name: string
  rating: number
  text: string
  location?: string
  avatar: string
}

export interface Stat {
  value: string
  label: string
  icon?: string
}

export interface ServiceCard {
  title: string
  description: string
  icon: string
}

export interface GalleryImage {
  id: number
  src: string
  alt: string
  category: string
}

export interface WhyChooseUsItem {
  title: string
  description: string
  icon: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface CategoryItem {
  name: string
  image: string
  slug: string
  productCount: number
}
