import React from "react"
import Link from "next/link"
import Container from "../layout/Container"

type CTASectionProps = {
  className?: string
}

const CTASection: React.FC<CTASectionProps> = ({ className }) => {
  const baseClasses =
    "pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden bg-gradient-to-br from-secondaryBg to-border"

  return (
    <section
      id="cta"
      className={className ? `${baseClasses} ${className}` : baseClasses}
    >
      <Container className="max-w-3xl text-center">
        <div className="bg-white rounded-2xl p-8 md:p-12 max-w-md mx-auto">
          <div className="text-4xl md:text-5xl font-bold text-primaryText mb-4">
            &ldquo;Your Next Breakthrough Starts Here.&rdquo;
          </div>
          <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
            Build stronger problem-solving skills, prepare for competitive programming, and take
            your coding journey to the next level.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#problem-solving"
              className="bg-primaryBlue text-white px-8 py-3 rounded hover:bg-deepBlue transition-colors font-medium"
            >
              Get Started
            </Link>
            <Link
              href="/#courses"
              className="bg-white text-primaryBlue px-8 py-3 rounded border border-primaryBlue hover:bg-primaryBlue/10 transition-colors font-medium"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default CTASection
export { CTASection, type CTASectionProps }
