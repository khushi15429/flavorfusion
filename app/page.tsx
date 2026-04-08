import { HeroSection } from "@/components/hero-section"
import { PopularDishes } from "@/components/popular-dishes"
import { CategorySection } from "@/components/category-section"
import { FeaturesSection } from "@/components/features-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PopularDishes />
      <CategorySection />
      <FeaturesSection />
    </>
  )
}
