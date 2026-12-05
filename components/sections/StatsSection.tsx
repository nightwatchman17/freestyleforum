import React from "react"
import { Container } from "../layout/Container"
import { SectionHeading } from "../common/SectionHeading"

type StatsSectionProps = {
  className?: string
}

const StatsSection: React.FC<StatsSectionProps> = ({ className }) => {
  const stats = [
    { value: "50+", label: "Learning Resources", description: "Video courses and tutorials" },
    { value: "200+", label: "Practice Problems", description: "Code challenges across difficulty levels" },
    { value: "10K+", label: "Active Learners", description: "Community of programming students" },
    { value: "20+", label: "Practice Contests", description: "Weekly coding competitions" },
  ]

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden ${className}">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.value} className="text-center p-6 rounded-lg bg-white/50 backdrop-blur-sm">
              <div className="text-4xl md:text-5xl font-bold text-primaryBlue mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 mb-1">{stat.label}</div>
              <div className="text-xs text-gray-500">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
export { StatsSection, type StatsSectionProps }