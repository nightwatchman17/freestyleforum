import React from "react"
import Container from "../layout/Container"
import { SectionHeading } from "../common/SectionHeading"
import { Badge } from "../common/Badge"
import { courses } from "../../data/courses"

type FeaturedCoursesSectionProps = {
  className?: string
}

const FeaturedCoursesSection: React.FC<FeaturedCoursesSectionProps> = ({
  className,
}) => {
  const baseClasses = "pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden"

  return (
    <section id="courses" className={className ? `${baseClasses} ${className}` : baseClasses}>
      <Container>
        <SectionHeading level={2}>Featured Courses</SectionHeading>
        <p className="text-gray-600 text-lg mb-8">
          Browse our curated selection of courses designed to level up your skills.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group rounded-lg bg-white p-6 border border-border/50 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="aspect-video rounded-md overflow-hidden mb-4 bg-gradient-to-br from-primaryBlue to-deepBlue flex items-end p-4">
                <span className="text-white/90 text-xs font-mono uppercase tracking-wider">
                  {course.difficulty} • {course.duration}
                </span>
              </div>
              <h3 className="text-lg font-medium text-primaryText mb-2">
                {course.title}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                {course.description}
              </p>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">{course.instructor}</span>
                  <Badge className="rounded-full text-xs px-2.5 py-0.5 font-medium">
                    {course.difficulty}
                  </Badge>
                </div>
                <div className="text-xs text-gray-400">
                  {course.duration} • {course.lessons} lessons
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default FeaturedCoursesSection
export { FeaturedCoursesSection, type FeaturedCoursesSectionProps }
