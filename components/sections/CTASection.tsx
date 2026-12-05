import React from "react"
import Container from "../layout/Container"
import { colors } from "../../config/theme"

type CTASectionProps = {
  className?: string
}

const CTASection: React.FC<CTASectionProps> = ({ className }) => {
  return (
    <section
      className="pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden ${className}"
      style={{ background: `linear-gradient(135deg, ${colors.secondaryBg} 0%, ${colors.border} 100%)` }}
    >
      <div className="max-w-3xl mx-auto text-center px-4">
        <div className="bg-white rounded-2xl p-8 md:p-12 max-w-md mx-auto">
          <div className="text-4xl md:text-5xl font-bold text-primaryText mb-4">
            "Your Next Breakthrough Starts Here."
          </div>
          <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
            Build stronger problem-solving skills, prepare for competitive programming, and take
            your coding journey to the next level.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/get-started"
              className="bg-primaryBlue text-white px-8 py-3 rounded hover:bg-deepBlue transition-colors font-medium"
            >
              Get Started
            </a>
            <a
              href="/courses"
              className="bg-white text-primaryBlue px-8 py-3 rounded border border-primaryBlue hover:bg-primaryBlue/10 transition-colors font-medium"
            >
              Browse Courses
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection
export { CTASection, type CTASectionProps }