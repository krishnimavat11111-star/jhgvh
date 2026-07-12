import Hero from '@/components/sections/Hero'
import Categories from '@/components/sections/Categories'
import FeaturedProducts from '@/components/sections/FeaturedProducts'
import About from '@/components/sections/About'
import Stats from '@/components/sections/Stats'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import Gallery from '@/components/sections/Gallery'
import Testimonials from '@/components/sections/Testimonials'
import Services from '@/components/sections/Services'
import Newsletter from '@/components/sections/Newsletter'
import FAQ from '@/components/sections/FAQ'
import VisitUs from '@/components/sections/VisitUs'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <About />
      <Stats />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <Services />
      <Newsletter />
      <FAQ />
      <VisitUs />
      <Contact />
    </>
  )
}
