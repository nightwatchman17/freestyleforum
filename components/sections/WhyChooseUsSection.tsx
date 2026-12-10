import React from "react"
import Container from "../layout/Container"
import { SectionHeading } from "../common/SectionHeading"

type WhyChooseUsSectionProps = {
  className?: string
}

const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({
  className,
}) => {
  const benefits = [
    {
      title: "Structured Learning Paths",
      description:
        "Follow curated roadmaps that guide you from beginner to advanced levels in your programming journey.",
    },
    {
      title: "Practice-Oriented Learning",
      description:
        "Learn by doing with hands-on exercises and real-world programming challenges after every concept.",
    },
    {
      title: "Competitive Programming Focus",
      description:
        "Dedicated tracks for competitive programming with regular contests and leaderboard challenges.",
    },
    {
      title: "Progress Tracking",
      description:
        "Track your learning progress, solve history, and performance metrics all in one dashboard.",
    },
    {
      title: "Community Learning",
      description:
        "Join a growing community of programmers, share solutions, and learn from peers.",
    },
    {
      title: "Expert Guidance",
      description:
        "Access video tutorials and tips from experienced programmers and competitive programming coaches.",
    },
  ]

  const baseClasses = "pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden"

  return (
    <section
      id="about"
      className={className ? `${baseClasses} ${className}` : baseClasses}
    >
      <Container>
        <SectionHeading level={2}>Why Choose freestyleforum?</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="p-6 rounded-lg bg-white border border-border/50 hover:border-primaryBlue/20 transition-colors"
            >
              <div className="w-8 h-8 rounded-md flex items-center justify-center mb-4">
                <svg
                  className="w-4 h-4 text-primaryBlue"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 8c1.93 0 3.82.46 5.5.82l3.15-2.15c.3-.2.6-.07.78.22.18.25.22.53.05.83l-3.16 2.15c-.77.52-1.71.82-2.85.82-2.05 0-3.71-1.66-3.71-3.71s1.66-3.71 3.71-3.71c.39 0 .71.05.94.1l2.16-3.24c.25-.38.08-.77-.22-.95-.3-.18-.66-.03-.83.17l-2.28 3.15c-.18.25-.22.53-.17.83.05.3.22.6.22.83z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-primaryText mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default WhyChooseUsSection
export { WhyChooseUsSection, type WhyChooseUsSectionProps }
