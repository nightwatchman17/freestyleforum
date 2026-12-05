import React from "react"
import { Container } from "../layout/Container"
import { SectionHeading } from "../common/SectionHeading"
import { Badge } from "../common/Badge"
import { courses } from "../../data/courses"

type FeaturedCoursesSectionProps = {
  className?: string
}

const FeaturedCoursesSection: React.FC<FeaturedCoursesSectionProps> = ({
  className,
}) => {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden ${className}">
      <div className="max-w-7xl mx-auto">
        <SectionHeading level={2}>Featured Courses</SectionHeading>
        <p className="text-gray-600 text-lg mb-8">
          Browse our curated selection of courses designed to level up your skills.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group rounded-lg bg-white p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="aspect-square rounded-md overflow-hidden mb-4">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="text-lg font-medium text-primaryText mb-2">
                {course.title}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                {course.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">{course.instructor}</span>
                  <Badge className="w-6 h-4 text-xs px-2">{course.difficulty}</Badge>
                </div>
                <div className="text-xs text-gray-400">
                  {course.duration} • {course.lessons} lessons
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedCoursesSection
export { FeaturedCoursesSection, type FeaturedCoursesSectionProps }