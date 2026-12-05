import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { SectionHeading } from "@/components/common/SectionHeading"
import { CTASection } from "@/components/sections/CTASection"
import { StatsSection } from "@/components/sections/StatsSection"
import { CategoriesSection } from "@/components/sections/CategoriesSection"
import { FeaturedCoursesSection } from "@/components/sections/FeaturedCoursesSection"
import { ProblemSolvingSection } from "@/components/sections/ProblemSolvingSection"
import { ICPCSection } from "@/components/sections/ICPCSection"
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection"
import { LearningJourneySection } from "@/components/sections/LearningJourneySection"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import HeroSection from "@/components/sections/HeroSection"

export default function HomePage() {
  return (
    <main className="pt-20">
      <Navbar />
      
      <HeroSection />
      
      <StatsSection />
      
      <CategoriesSection />
      
      <FeaturedCoursesSection />
      
      <ProblemSolvingSection />
      
      <ICPCSection />
      
      <WhyChooseUsSection />
      
      <LearningJourneySection />
      
      <TestimonialsSection />
      
      <CTASection />
      
      <Footer />
    </main>
  )
}