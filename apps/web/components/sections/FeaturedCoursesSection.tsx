import React from "react";
import Container from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Badge } from "@/components/common/Badge";
import { courses } from "@/data/courses";

type FeaturedCoursesSectionProps = {
  className?: string;
};

export function FeaturedCoursesSection({
  className,
}: FeaturedCoursesSectionProps) {
  const baseClasses = "py-16 md:py-24 bg-secondaryBg";

  return (
    <section
      id="courses"
      className={className ? `${baseClasses} ${className}` : baseClasses}
    >
      <Container>
        <SectionHeading level={2}>Featured Courses</SectionHeading>
        <p className="mb-10 max-w-2xl text-lg text-secondaryText">
          Browse our curated selection of courses designed to level up your skills.
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <article
              key={course.id}
              className="flex flex-col rounded-lg border border-border/70 bg-white p-6 transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="mb-4 flex aspect-video items-end rounded-md bg-gradient-to-br from-primaryBlue to-deepBlue p-4">
                <span className="font-mono text-xs uppercase tracking-wider text-white/95">
                  {course.difficulty} • {course.duration}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-primaryText">
                {course.title}
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-secondaryText">
                {course.description}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-primaryText">
                    {course.instructor}
                  </span>
                  <Badge className="rounded-full px-2.5 py-0.5 text-xs font-medium">
                    {course.difficulty}
                  </Badge>
                </div>
                <div className="text-xs text-mutedText">
                  {course.duration} • {course.lessons} lessons
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedCoursesSection;
export type { FeaturedCoursesSectionProps };
