"use client";

import React, { useState } from "react";
import Container from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Badge, type BadgeVariant } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";
import { type CourseDifficulty, courses } from "@/data/courses";

type FeaturedCoursesSectionProps = {
  className?: string;
};

type FilterOption = "All" | CourseDifficulty;

const filters: FilterOption[] = ["All", "Beginner", "Intermediate", "Advanced"];

const difficultyVariant: Record<CourseDifficulty, BadgeVariant> = {
  Beginner: "beginner",
  Intermediate: "intermediate",
  Advanced: "advanced",
};

const cardHeaderGradient: Record<CourseDifficulty, string> = {
  Beginner: "from-emerald-600 to-teal-700",
  Intermediate: "from-blue-600 to-indigo-700",
  Advanced: "from-primaryBlue to-deepBlue",
};

export function FeaturedCoursesSection({
  className,
}: FeaturedCoursesSectionProps) {
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<FilterOption>("All");

  const filteredCourses =
    selectedDifficulty === "All"
      ? courses
      : courses.filter((c) => c.difficulty === selectedDifficulty);

  const baseClasses = "pt-20 pb-16 md:pt-28 md:pb-24 relative overflow-hidden";

  return (
    <section
      id="courses"
      className={className ? `${baseClasses} ${className}` : baseClasses}
    >
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionHeading level={2}>Featured Courses</SectionHeading>
            <p className="max-w-2xl text-lg text-textSecondary">
              Browse our curated selection of courses designed to level up your
              skills.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter courses by difficulty"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-borderDefault bg-surface p-1"
          >
            {filters.map((filter) => {
              const active = selectedDifficulty === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedDifficulty(filter)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-accent text-white shadow-xs"
                      : "text-textSecondary hover:bg-surfaceSubtle hover:text-textPrimary"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCourses.map((course) => (
            <Card
              key={course.id}
              as="article"
              hoverable
              className="flex flex-col"
            >
              <div
                className={`mb-4 flex aspect-video items-end rounded-lg bg-gradient-to-br ${cardHeaderGradient[course.difficulty]} p-4`}
              >
                <span className="font-mono text-xs uppercase tracking-wider text-white/95">
                  {course.difficulty} • {course.duration}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-textPrimary">
                {course.title}
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-textSecondary">
                {course.description}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-borderDefault pt-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-textPrimary">
                    {course.instructor}
                  </span>
                  <Badge
                    variant={difficultyVariant[course.difficulty]}
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                  >
                    {course.difficulty}
                  </Badge>
                </div>
                <div className="text-xs text-textMuted">
                  {course.duration} • {course.lessons} lessons
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedCoursesSection;
export type { FeaturedCoursesSectionProps };
