import type { NavLink, Product, Testimonial, Stat, ServiceCard, GalleryImage, WhyChooseUsItem, FAQItem, CategoryItem } from '@/types'

export const BUSINESS = {
  name: "ARTVIEW Handicrafts",
  shortName: "ARTVIEW",
  tagline: 'Authentic Kutch Handicrafts & Ethnic Fashion',
  subtitle: 'Discover premium Bandhani Sarees, Lehengas, Kutchi embroidery, handmade handicrafts, and elegant ethnic wear crafted with tradition and love.',
  phone: '+91 99135 04135',
  phoneDisplay: '+91 99135 04135',
  phoneRaw: '+919913504135',
  address: 'KT Shah Road, Rameshwar Colony, Mandvi, Kutch, Gujarat 370465, India',
  addressShort: 'KT Shah Road, Rameshwar Colony, Mandvi',
  city: 'Mandvi',
  state: 'Gujarat',
  zip: '370465',
  area: 'Kutch',
  hours: {
    monSat: '8:30 AM – 8:30 PM',
    sunday: '8:30 AM – 11:00 PM',
  },
  hoursNote: 'Open Daily',
  rating: 4.2,
  reviews: '166+',
  email: 'info@artviewhandicrafts.com',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690!2d69!3d22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sen!2sin!4v1',
  whatsapp: '919913504135',
  mapLink: 'https://maps.google.com/?q=ARTVIEW+Handicrafts+Mandvi',
  founder: 'Krishna Nimavat',
  foundedYear: 2020,
} as const

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/products' },
  { label: 'About', href: '/#about' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'Contact', href: '/#contact' },
]

export const CATEGORIES: CategoryItem[] = [
  { name: 'Bandhani Sarees', image: 'https://images.unsplash.com/photo-1583391733956-6c78276447f1?w=600&q=80', slug: 'bandhani-sarees', productCount: 24 },
  { name: 'Designer Sarees', image: 'https://images.unsplash.com/photo-1602752250011-3d0b3e1f5c7c?w=600&q=80', slug: 'designer-sarees', productCount: 36 },
  { name: 'Silk Sarees', image: 'https://images.unsplash.com/photo-1610192049581-f25be5db2f48?w=600&q=80', slug: 'silk-sarees', productCount: 18 },
  { name: 'Lehenga Choli', image: 'https://images.unsplash.com/photo-1604654894610-d1f2c5c9c5d1?w=600&q=80', slug: 'lehenga-choli', productCount: 15 },
  { name: 'Kutchi Embroidery', image: 'https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=600&q=80', slug: 'kutchi-embroidery', productCount: 28 },
  { name: 'Handmade Handbags', image: 'https://images.unsplash.com/photo-1605000797499-95a379c3c6f8?w=600&q=80', slug: 'handmade-handbags', productCount: 12 },
]

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Premium Bandhani Silk Saree', description: 'Exquisite handcrafted Bandhani saree in pure silk with traditional tie-dye patterns from Kutch.', price: 5499, originalPrice: 8999, image: 'https://images.unsplash.com/photo-1583391733956-6c78276447f1?w=600&q=80', images: ['https://images.unsplash.com/photo-1583391733956-6c78276447f1?w=600&q=80', 'https://images.unsplash.com/photo-1607705703571-c2a2ad0f3e3f?w=600&q=80', 'https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=600&q=80'], category: 'bandhani-sarees', rating: 4.5, reviewCount: 28, colors: ['#6B1D2F', '#C8A44E', '#1a5c3a', '#1a3c5c'], sizes: ['Free'], material: 'Pure Silk', fabric: 'Silk', embroidery: 'Bandhani', washCare: 'Dry Clean Only', isBestSeller: true },
  { id: 2, name: 'Designer Bridal Lehenga', description: 'Stunning bridal lehenga with intricate Kutchi embroidery and traditional mirror work.', price: 25999, originalPrice: 39999, image: 'https://images.unsplash.com/photo-1602752250011-3d0b3e1f5c7c?w=600&q=80', images: ['https://images.unsplash.com/photo-1602752250011-3d0b3e1f5c7c?w=600&q=80', 'https://images.unsplash.com/photo-1604654894610-d1f2c5c9c5d1?w=600&q=80'], category: 'bridal-sarees', rating: 4.8, reviewCount: 15, colors: ['#6B1D2F', '#C8A44E', '#8B0000'], sizes: ['S', 'M', 'L', 'XL'], material: 'Georgette', fabric: 'Georgette', embroidery: 'Kutchi Embroidery', washCare: 'Dry Clean Only', isNew: true },
  { id: 3, name: 'Luxury Silk Saree with Zari', description: 'Luxurious pure silk saree with intricate gold zari work, perfect for weddings and festivals.', price: 8499, originalPrice: 12999, image: 'https://images.unsplash.com/photo-1610192049581-f25be5db2f48?w=600&q=80', images: ['https://images.unsplash.com/photo-1610192049581-f25be5db2f48?w=600&q=80'], category: 'silk-sarees', rating: 4.6, reviewCount: 22, colors: ['#C8A44E', '#6B1D2F', '#800020', '#191970'], sizes: ['Free'], material: 'Pure Silk', fabric: 'Silk', embroidery: 'Zari', washCare: 'Dry Clean Only', isBestSeller: true },
  { id: 4, name: 'Cotton Bandhani Saree', description: 'Lightweight cotton saree with authentic Bandhani print, comfortable for daily and festive wear.', price: 1999, originalPrice: 3499, image: 'https://images.unsplash.com/photo-1607705703571-c2a2ad0f3e3f?w=600&q=80', images: ['https://images.unsplash.com/photo-1607705703571-c2a2ad0f3e3f?w=600&q=80'], category: 'bandhani-sarees', rating: 4.3, reviewCount: 45, colors: ['#FFD700', '#FF6347', '#20B2AA', '#DDA0DD'], sizes: ['Free'], material: 'Pure Cotton', fabric: 'Cotton', embroidery: 'Bandhani', washCare: 'Hand Wash', isNew: true },
  { id: 5, name: 'Kutchi Embroidery Kurti', description: 'Hand-embroidered kurti showcasing authentic Kutchi stitch work by local artisans.', price: 2499, originalPrice: 3999, image: 'https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=600&q=80', images: ['https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=600&q=80'], category: 'kurtis', rating: 4.4, reviewCount: 33, colors: ['#6B1D2F', '#C8A44E', '#FFFFFF', '#000000'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], material: 'Cotton', fabric: 'Cotton', embroidery: 'Kutchi Embroidery', washCare: 'Hand Wash', isBestSeller: true },
  { id: 6, name: 'Designer Lehenga Choli', description: 'Beautiful lehenga choli set with embroidered blouse and flowing skirt for festive occasions.', price: 12999, originalPrice: 19999, image: 'https://images.unsplash.com/photo-1604654894610-d1f2c5c9c5d1?w=600&q=80', images: ['https://images.unsplash.com/photo-1604654894610-d1f2c5c9c5d1?w=600&q=80'], category: 'lehenga-choli', rating: 4.7, reviewCount: 19, colors: ['#6B1D2F', '#C8A44E', '#FF1493', '#00CED1'], sizes: ['S', 'M', 'L', 'XL'], material: 'Georgette', fabric: 'Georgette', embroidery: 'Sequins & Zari', washCare: 'Dry Clean Only', isNew: true },
  { id: 7, name: 'Chaniya Choli Set', description: 'Traditional Gujarati chaniya choli with mirror work and colorful embroidery for Navratri.', price: 3999, originalPrice: 5999, image: 'https://images.unsplash.com/photo-1608032077018-c9aad9565aa8?w=600&q=80', images: ['https://images.unsplash.com/photo-1608032077018-c9aad9565aa8?w=600&q=80'], category: 'chaniya-choli', rating: 4.5, reviewCount: 27, colors: ['#FF4500', '#9370DB', '#FF69B4', '#00FF7F'], sizes: ['S', 'M', 'L', 'XL'], material: 'Cotton Blend', fabric: 'Cotton Blend', embroidery: 'Mirror Work', washCare: 'Hand Wash', isBestSeller: true },
  { id: 8, name: 'Handmade Kutchi Bag', description: 'Authentic handcrafted bag with traditional Kutchi embroidery and leather detailing.', price: 1499, originalPrice: 2499, image: 'https://images.unsplash.com/photo-1605000797499-95a379c3c6f8?w=600&q=80', images: ['https://images.unsplash.com/photo-1605000797499-95a379c3c6f8?w=600&q=80'], category: 'handmade-handbags', rating: 4.6, reviewCount: 38, colors: ['#6B1D2F', '#C8A44E', '#8B4513', '#000000'], sizes: ['One Size'], material: 'Leather & Fabric', fabric: 'Cotton & Leather', embroidery: 'Kutchi Embroidery', washCare: 'Spot Clean', isBestSeller: true },
  { id: 9, name: 'Kutchi Home Decor Set', description: 'Handcrafted home decor items including embroidered wall hangings and mirror work.', price: 2999, originalPrice: 4999, image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80', images: ['https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80'], category: 'home-decor', rating: 4.3, reviewCount: 16, colors: ['#C8A44E', '#6B1D2F', '#008000', '#FF6347'], sizes: ['Set of 3'], material: 'Mixed Fabrics', fabric: 'Cotton & Silk', embroidery: 'Kutchi Embroidery', washCare: 'Dry Dust Only', isNew: true },
  { id: 10, name: 'Designer Dupatta', description: 'Elegant designer dupatta with gota patti and embroidered borders, perfect for festive wear.', price: 1499, originalPrice: 2499, image: 'https://images.unsplash.com/photo-1603852452515-2dc92bd778b6?w=600&q=80', images: ['https://images.unsplash.com/photo-1603852452515-2dc92bd778b6?w=600&q=80'], category: 'dupattas', rating: 4.4, reviewCount: 41, colors: ['#C8A44E', '#6B1D2F', '#FFFFFF', '#FFD700'], sizes: ['One Size'], material: 'Silk Blend', fabric: 'Silk Blend', embroidery: 'Gota Patti', washCare: 'Dry Clean Only', isBestSeller: true },
  { id: 11, name: 'Embroidered Shawl', description: 'Warm and stylish shawl with delicate Kutchi embroidery, perfect for winter evenings.', price: 1999, originalPrice: 3499, image: 'https://images.unsplash.com/photo-1603852452515-2dc92bd778b6?w=600&q=80', images: ['https://images.unsplash.com/photo-1603852452515-2dc92bd778b6?w=600&q=80'], category: 'shawls', rating: 4.2, reviewCount: 24, colors: ['#6B1D2F', '#C8A44E', '#808080', '#8B4513'], sizes: ['One Size'], material: 'Pashmina Blend', fabric: 'Pashmina Blend', embroidery: 'Kutchi Embroidery', washCare: 'Dry Clean Only' },
  { id: 12, name: 'Bridal Silk Saree', description: 'Magnificent bridal silk saree with heavy zari border and intricate motif work.', price: 18999, originalPrice: 28999, image: 'https://images.unsplash.com/photo-1583391733956-6c78276447f1?w=600&q=80', images: ['https://images.unsplash.com/photo-1583391733956-6c78276447f1?w=600&q=80'], category: 'bridal-sarees', rating: 4.9, reviewCount: 12, colors: ['#6B1D2F', '#C8A44E', '#800020'], sizes: ['Free'], material: 'Kanjivaram Silk', fabric: 'Pure Silk', embroidery: 'Zari & Resham', washCare: 'Dry Clean Only', isNew: true },
  { id: 13, name: 'Festival Collection Saree', description: 'Vibrant festival saree with traditional motifs and rich color combinations.', price: 4499, originalPrice: 6999, image: 'https://images.unsplash.com/photo-1583391733956-6c78276447f1?w=600&q=80', images: ['https://images.unsplash.com/photo-1583391733956-6c78276447f1?w=600&q=80'], category: 'festival-collection', rating: 4.4, reviewCount: 31, colors: ['#FF4500', '#FFD700', '#6B1D2F', '#008000'], sizes: ['Free'], material: 'Silk Blend', fabric: 'Silk Blend', embroidery: 'Zari', washCare: 'Dry Clean Only', isBestSeller: true },
  { id: 14, name: 'Fashion Earrings Set', description: 'Handcrafted fashion earrings set with traditional Kutchi design elements.', price: 399, originalPrice: 799, image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80', images: ['https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80'], category: 'fashion-accessories', rating: 4.1, reviewCount: 53, colors: ['#C8A44E', '#6B1D2F', '#FFD700'], sizes: ['One Size'], material: 'Brass & Glass', fabric: 'Metal', washCare: 'Keep Dry' },
  { id: 15, name: 'Decorative Gift Box', description: 'Beautifully packaged gift box with assorted Kutchi handicraft items, perfect for gifting.', price: 999, originalPrice: 1999, image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&q=80', images: ['https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&q=80'], category: 'decorative-gift-items', rating: 4.5, reviewCount: 20, sizes: ['One Size'], material: 'Mixed', washCare: 'N/A', isNew: true },
]

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  { title: 'Authentic Kutch Handicrafts', description: 'Genuine Kutchi embroidery and handcrafted products made by skilled local artisans of Kutch.', icon: 'Sparkles' },
  { title: 'Premium Quality', description: 'Carefully curated products with focus on premium quality materials and superior craftsmanship.', icon: 'Award' },
  { title: 'Affordable Pricing', description: 'Luxury handicrafts and ethnic wear at prices that offer exceptional value for money.', icon: 'BadgeIndianRupee' },
  { title: 'Trusted Local Store', description: 'A trusted name in Mandvi, Kutch with 166+ happy customers and a 4.2-star rating.', icon: 'Star' },
  { title: 'Festival Collection', description: 'Special curated collections for Diwali, Navratri, and all festive occasions.', icon: 'Calendar' },
  { title: 'Wedding Shopping', description: 'Complete bridal and wedding shopping with premium sarees, lehengas, and accessories.', icon: 'Heart' },
  { title: 'Wide Variety', description: 'From sarees to handicrafts, home decor to fashion accessories — endless choices.', icon: 'Layers' },
  { title: 'Friendly Customer Service', description: 'Personalized shopping assistance with warm, helpful staff dedicated to your satisfaction.', icon: 'Users' },
  { title: 'Fast Delivery & Easy Returns', description: 'Secure packaging, fast shipping, and hassle-free return policy for complete peace of mind.', icon: 'Truck' },
]

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'Priya Desai', rating: 5, text: 'Beautiful Bandhani collection. I found the perfect saree for my sister\'s wedding. The quality is exceptional and prices are very reasonable.', location: 'Ahmedabad', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
  { id: 2, name: 'Rajesh Mehta', rating: 4, text: 'Excellent quality products. The Kutchi embroidery work is amazing. Very helpful staff who guided us through the entire collection.', location: 'Mandvi', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
  { id: 3, name: 'Anita Shah', rating: 5, text: 'Perfect place for wedding shopping. We bought bridal lehenga and sarees for the whole family. The variety is incredible.', location: 'Mumbai', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
  { id: 4, name: 'Vikram Joshi', rating: 5, text: 'Traditional Kutchi embroidery is amazing. The handcrafted bags and home decor items are one-of-a-kind. Highly recommend visiting.', location: 'Surat', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80' },
  { id: 5, name: 'Sneha Patel', rating: 4, text: 'Huge variety of sarees! From Bandhani to silk, they have it all. The staff is very friendly and helped me find exactly what I wanted.', location: 'Rajkot', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80' },
  { id: 6, name: 'Deepak Sharma', rating: 5, text: 'Reasonable prices and authentic handicrafts. Bought beautiful gift items for my family. This is the go-to place for Kutch handicrafts.', location: 'Delhi', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80' },
  { id: 7, name: 'Komal Trivedi', rating: 4, text: 'Excellent collection of chaniya cholis for Navratri. The mirror work and embroidery are beautiful. Will definitely visit again.', location: 'Vadodara', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80' },
  { id: 8, name: 'Nirav Shah', rating: 5, text: 'Best place for bridal shopping in Mandvi. The silk saree collection is outstanding. Very professional and courteous staff.', location: 'Kutch', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80' },
]

export const STATS: Stat[] = [
  { value: '166+', label: 'Happy Customers', icon: 'Star' },
  { value: '4.2', label: 'Star Rating', icon: 'Award' },
  { value: '25+', label: 'Product Categories', icon: 'ShoppingBag' },
  { value: 'Premium', label: 'Quality Products', icon: 'Heart' },
]

export const SERVICES: ServiceCard[] = [
  { title: 'Authentic Handicrafts', description: 'Genuine Kutchi embroidery and handcrafted products from local artisans.', icon: 'Sparkles' },
  { title: 'Bridal Collection', description: 'Premium bridal sarees, lehengas, and wedding accessories.', icon: 'Heart' },
  { title: 'Festive Wear', description: 'Special collections for Navratri, Diwali, and all festivals.', icon: 'Calendar' },
  { title: 'Bandhani Sarees', description: 'Traditional Bandhani sarees in silk, cotton, and georgette.', icon: 'Palette' },
  { title: 'Home Decor', description: 'Handcrafted home decor items and decorative gift pieces.', icon: 'Home' },
  { title: 'Custom Orders', description: 'Custom embroidery and tailoring services for special occasions.', icon: 'Pen' },
  { title: 'Gift Items', description: 'Curated gift boxes and souvenir items from Kutch.', icon: 'Gift' },
  { title: 'Worldwide Shipping', description: 'We ship our authentic products across India and internationally.', icon: 'Globe' },
]

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, src: 'https://images.unsplash.com/photo-1583391733956-6c78276447f1?w=600&q=80', alt: 'Bandhani Silk Saree Collection', category: 'Sarees' },
  { id: 2, src: 'https://images.unsplash.com/photo-1602752250011-3d0b3e1f5c7c?w=600&q=80', alt: 'Bridal Lehenga Collection', category: 'Bridal' },
  { id: 3, src: 'https://images.unsplash.com/photo-1610192049581-f25be5db2f48?w=600&q=80', alt: 'Luxury Silk Saree', category: 'Sarees' },
  { id: 4, src: 'https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=600&q=80', alt: 'Kutchi Embroidery Work', category: 'Embroidery' },
  { id: 5, src: 'https://images.unsplash.com/photo-1608032077018-c9aad9565aa8?w=600&q=80', alt: 'Chaniya Choli Collection', category: 'Ethnic' },
  { id: 6, src: 'https://images.unsplash.com/photo-1604654894610-d1f2c5c9c5d1?w=600&q=80', alt: 'Designer Lehenga', category: 'Bridal' },
  { id: 7, src: 'https://images.unsplash.com/photo-1605000797499-95a379c3c6f8?w=600&q=80', alt: 'Handmade Kutchi Bags', category: 'Handicrafts' },
  { id: 8, src: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80', alt: 'Home Decor Collection', category: 'Handicrafts' },
  { id: 9, src: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&q=80', alt: 'Gift Items Collection', category: 'Gifts' },
  { id: 10, src: 'https://images.unsplash.com/photo-1603852452515-2dc92bd778b6?w=600&q=80', alt: 'Dupatta Collection', category: 'Accessories' },
  { id: 11, src: 'https://images.unsplash.com/photo-1607705703571-c2a2ad0f3e3f?w=600&q=80', alt: 'Cotton Bandhani Sarees', category: 'Sarees' },
  { id: 12, src: 'https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=600&q=80', alt: 'Kutchi Embroidery Kurti', category: 'Ethnic' },
  { id: 13, src: 'https://images.unsplash.com/photo-1583391733956-6c78276447f1?w=600&q=80', alt: 'Designer Saree Collection', category: 'Sarees' },
  { id: 14, src: 'https://images.unsplash.com/photo-1602752250011-3d0b3e1f5c7c?w=600&q=80', alt: 'Wedding Collection', category: 'Bridal' },
  { id: 15, src: 'https://images.unsplash.com/photo-1610192049581-f25be5db2f48?w=600&q=80', alt: 'Festival Saree Collection', category: 'Festival' },
]

export const FAQS: FAQItem[] = [
  { question: 'What products does ARTVIEW Handicrafts offer?', answer: 'We offer a wide range of products including Bandhani sarees, designer sarees, silk sarees, bridal wear, lehenga choli, chaniya choli, kurtis, dress materials, dupattas, shawls, Kutchi embroidery clothing, handmade handbags, home decor, decorative gift items, and fashion accessories.' },
  { question: 'Where is ARTVIEW Handicrafts located?', answer: 'We are located at KT Shah Road, Rameshwar Colony, Mandvi, Kutch, Gujarat 370465, India. We are easily accessible and a popular destination for authentic Kutch handicrafts.' },
  { question: 'What are your store hours?', answer: 'We are open Monday to Saturday from 8:30 AM to 8:30 PM, and on Sunday from 8:30 AM to 11:00 PM.' },
  { question: 'Do you sell authentic Kutch handicrafts?', answer: 'Absolutely! We specialize in authentic Kutchi embroidery and handcrafted products made by skilled local artisans from the Kutch region.' },
  { question: 'Do you have bridal collections?', answer: 'Yes! We have an extensive bridal collection including designer lehengas, bridal silk sarees, bridal accessories, and complete wedding shopping for the entire family.' },
  { question: 'What is the price range of your products?', answer: 'Our products range from affordable gifts starting at ₹399 to premium bridal collections up to ₹25,999. We offer products for every budget without compromising on quality.' },
  { question: 'Do you ship products?', answer: 'Yes, we ship across India and internationally. Contact us for shipping details and charges.' },
  { question: 'Can I visit the store as a tourist?', answer: 'Absolutely! We welcome tourists visiting Mandvi and Kutch. Our store offers a wide range of authentic Kutch handicrafts and souvenirs.' },
  { question: 'What is your return policy?', answer: 'We offer easy returns within 7 days of purchase for unused products in original condition. Please contact us for any return-related queries.' },
  { question: 'Do you accept bulk orders?', answer: 'Yes! We accept bulk orders for weddings, corporate gifts, and events. Contact us for special pricing on bulk orders.' },
]
