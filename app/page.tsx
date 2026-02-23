import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { NewArrivalsSection } from "@/components/new-arrivals-section"
import { CategoryGrid } from "@/components/category-grid"
import { FeaturedProducts } from "@/components/featured-products"
import { EditorialBanner } from "@/components/editorial-banner"
import { NewsletterSection } from "@/components/newsletter-section"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <NewArrivalsSection />
        <CategoryGrid />
        <FeaturedProducts />
        <EditorialBanner />
        <NewsletterSection />
      </main>
      <SiteFooter />
    </>
  )
}
