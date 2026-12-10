import React from "react"
import Container from "../layout/Container"
import { SectionHeading } from "../common/SectionHeading"

type LearningJourneySectionProps = {
  className?: string
}

const LearningJourneySection: React.FC<LearningJourneySectionProps> = ({
  className,
}) => {
  const steps = [
    {
      title: "1",
      label: "Choose Your Learning Path",
      description:
        "Select from structured learning paths based on your goals — whether it's competitive programming, interview preparation, or mastering data structures.",
    },
    {
      title: "2",
      label: "Learn the Concepts",
      description:
        "Watch video lessons and read concise explanations covering fundamental and advanced programming concepts.",
    },
    {
      title: "3",
      label: "Practice Problems",
      description:
        "Apply what you've learned with hands-on coding exercises, progressing from easy to difficult problems.",
    },
    {
      title: "4",
      label: "Compete and Improve",
      description:
        "Participate in contests, compare your solutions with others, and track your improvement over time.",
    },
  ]

  const baseClasses = "pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden"

  return (
    <section className={className ? `${baseClasses} ${className}` : baseClasses}>
      <Container>
        <SectionHeading level={2}>Your Learning Journey</SectionHeading>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.title}
              className="p-6 rounded-lg bg-white border border-border/50 text-center transform hover:scale-[1.01] transition-transform"
            >
              <div className="w-12 h-12 rounded-full bg-primaryBlue/10 mx-auto mb-4 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-primaryBlue"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2zm0 2c4.41 0 8 3.59 8 8s-3.59 8-8 8S4 14.41 4 12s3.59-8 8-8zm0 6c2.76 0 5 2.24 5 5s-2.24 5-5 5S7 14.76 7 12s2.24-5 5-5zm0 10.5c-3.82 0-7-3.18-7-7s3.18-7 7-7 7 3.18 7 7-3.18 7-7 7z"
                  />
                </svg>
              </div>
              <div className="text-3xl font-bold text-primaryBlue mb-2">{step.title}</div>
              <div className="text-sm font-medium text-primaryText mb-1">{step.label}</div>
              <p className="text-gray-500 text-xs line-clamp-2">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default LearningJourneySection
export { LearningJourneySection, type LearningJourneySectionProps }
