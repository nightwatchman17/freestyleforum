import React from "react"
import Container from "../layout/Container"
import { SectionHeading } from "../common/SectionHeading"

type ProblemSolvingSectionProps = {
  className?: string
}

const ProblemSolvingSection: React.FC<ProblemSolvingSectionProps> = ({
  className,
}) => {
  const baseClasses = "pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden"

  return (
    <section
      id="problem-solving"
      className={className ? `${baseClasses} ${className}` : baseClasses}
    >
      <Container>
        <SectionHeading level={2}>Problem Solving Environment</SectionHeading>
        <p className="text-gray-600 text-lg mb-8">
          Practice problem-solving with topic-based exercises, difficulty levels, and
          comprehensive algorithm and data structure coverage.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div>
            <div className="w-12 h-12 rounded-full bg-primaryBlue/10 flex items-center justify-center mb-6">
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
            <h3 className="text-xl font-medium text-primaryText mb-3">Topic-based Practice</h3>
            <p className="text-gray-500 text-sm">
              Practice problems organized by topics and categories for structured learning.
            </p>
          </div>

          <div>
            <div className="w-12 h-12 rounded-full bg-primaryBlue/10 flex items-center justify-center mb-6">
              <svg
                className="w-6 h-6 text-primaryBlue"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 2c4.41 0 8 3.59 8 8s-3.59 8-8 8S4 14.41 4 12s3.59-8 8-8zm0 6c2.76 0 5 2.24 5 5s-2.24 5-5 5S7 14.76 7 12s2.24-5 5-5zm0 10.5c-3.82 0-7-3.18-7-7s3.18-7 7-7 7 3.18 7 7-3.18 7-7 7z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-primaryText mb-3">Difficulty Levels</h3>
            <p className="text-gray-500 text-sm">
              Problems categorized from beginner to advanced with progressive difficulty.
            </p>
          </div>

          <div>
            <div className="w-12 h-12 rounded-full bg-primaryBlue/10 flex items-center justify-center mb-6">
              <svg
                className="w-6 h-6 text-primaryBlue"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 2c4.41 0 8 3.59 8 8s-3.59 8-8 8S4 14.41 4 12s3.59-8 8-8zm0 6c2.76 0 5 2.24 5 5s-2.24 5-5 5S7 14.76 7 12s2.24-5 5-5zm0 10.5c-3.82 0-7-3.18-7-7s3.18-7 7-7 7 3.18 7 7-3.18 7-7 7z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-primaryText mb-3">Algorithm Coverage</h3>
            <p className="text-gray-500 text-sm">
              Comprehensive coverage of algorithms from sorting to graph theory.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ProblemSolvingSection
export { ProblemSolvingSection, type ProblemSolvingSectionProps }
