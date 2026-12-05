import React from "react"
import { Container } from "../layout/Container"
import { Badge } from "../common/Badge"
import { SectionHeading } from "../common/SectionHeading"

type CategoriesSectionProps = {
  className?: string
}

const CategoriesSection: React.FC<CategoriesSectionProps> = ({ className }) => {
  const categories = [
    {
      id: "competitive-programming",
      title: "Competitive Programming",
      icon: "trophy",
      description:
        "Test your skills against programmers worldwide and climb the leaderboards.",
    },
    {
      id: "data-structures-algorithms",
      title: "Data Structures & Algorithms",
      icon: "database",
      description:
        "Master fundamental and advanced data structures for efficient problem solving.",
    },
    {
      id: "icpc-preparation",
      title: "ICPC Preparation",
      icon: "globe",
      description:
        "Prepare for the International Collegiate Programming Contest with specialized training.",
    },
    {
      id: "programming-fundamentals",
      title: "Programming Fundamentals",
      icon: "code",
      description:
        "Build strong foundations in programming concepts and language fundamentals.",
    },
    {
      id: "algorithmic-thinking",
      title: "Algorithmic Thinking",
      icon: "brain",
      description:
        "Develop systematic approaches to break down complex problems into solvable steps.",
    },
    {
      id: "coding-interview",
      title: "Coding Interview Preparation",
      icon: "briefcase",
      description:
        "Ace technical interviews with pattern-based problem solving and mock interviews.",
    },
  ]

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden ${className}">
      <div className="max-w-7xl mx-auto">
        <SectionHeading level={2}>Learning Categories</SectionHeading>
        <p className="text-gray-600 text-lg mb-8 max-w-2xl">
          Choose your learning path and start mastering programming concepts today.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group rounded-lg bg-white p-5 hover:bg-primaryBlue/5 transition-colors cursor-pointer"
            >
              <Badge className="w-6 h-6 rounded-md flex items-center justify-center mb-4">
                <svg
                  className="w-4 h-4 text-primaryBlue group-hover:text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    d="M12 2l3.09 6.26L22 9.5l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L7 14.14 2 9.5 5.91 6.26L12 2z"
                  />
                </svg>
              </Badge>
              <h3 className="text-lg font-medium text-primaryText mb-2">
                {category.title}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2">
                {category.description}
              </p>
              <a
                href={`/#${category.id}`}
                className="text-primaryBlue text-sm font-medium hover:underline transition-colors"
              >
                Explore
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoriesSection
export { CategoriesSection, type CategoriesSectionProps }