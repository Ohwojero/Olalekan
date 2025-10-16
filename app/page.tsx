import { Hero } from "@/components/hero"
import { StatsSection } from "@/components/stats-section"
import { FeaturedCollections } from "@/components/featured-collections"
import { NewArrivals } from "@/components/new-arrivals"
import { ProductCarousel } from "@/components/product-carousel"
import { Testimonials } from "@/components/testimonials"
import { Newsletter } from "@/components/newsletter"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <StatsSection />
        <FeaturedCollections />
        <NewArrivals />
        <ProductCarousel />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
