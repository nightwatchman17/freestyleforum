import React from "react"
import Link from "next/link"
import Container from "../layout/Container"
import { SectionHeading } from "../common/SectionHeading"

type HeroSectionProps = {
  className?: string
}

const HeroSection: React.FC<HeroSectionProps> = ({ className }) => {
  const baseClasses = "pt-32 pb-24 md:pt-48 md:pb-32 relative overflow-hidden"

  return (
    <section className={className ? `${baseClasses} ${className}` : baseClasses}>
      <div
        className="absolute inset-0 bg-gradient-to-b from-primaryBlue/10 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <SectionHeading
              level={1}
              className="text-4xl md:text-5xl font-bold text-primaryText leading-tight"
            >
              Think. Code. Compete. Grow.
            </SectionHeading>
            <p className="text-gray-600 text-lg md:text-xl mb-6 max-w-xl">
              Your Journey to Becoming a Better Programmer Starts Here.
            </p>
            <p className="text-gray-600 text-base md:text-lg mb-8 leading-relaxed">
              Master problem solving, strengthen your algorithmic thinking, prepare for ICPC,
              and build your programming future with freestyleforum.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/#courses"
                className="bg-primaryBlue text-white px-6 py-3 rounded hover:bg-deepBlue transition-colors font-medium"
                aria-label="Explore Courses"
              >
                Explore Courses
              </Link>
              <Link
                href="/#problem-solving"
                className="bg-white text-primaryBlue px-6 py-3 rounded border border-primaryBlue hover:bg-primaryBlue/10 transition-colors font-medium"
                aria-label="Start Problem Solving"
              >
                Start Problem Solving
              </Link>
            </div>
          </div>

          <div className="lg:order-2 relative">
            <div className="relative h-64 w-full rounded-lg overflow-hidden bg-secondaryBg">
              <div className="absolute inset-0 bg-gradient-to-br from-primaryBlue to-deepBlue" />
              <div className="relative z-10 p-6 text-white">
                <div className="text-lg font-medium">Code Editor</div>
                <div className="text-sm opacity-80">Dashboard-inspired</div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default HeroSection
export { HeroSection, type HeroSectionProps }
