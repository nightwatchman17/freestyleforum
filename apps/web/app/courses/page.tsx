import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import { Chip } from "@/components/common/Chip";
import { courses } from "@/data/courses";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Code Camp 1.0 and Math Olympiad BaseCamp — structured courses with weekly live classes, practice problems, and mentor feedback.",
};

const includes = [
  "Available courses",
  "Weekly problem sets",
  "Live training sessions",
  "Mentor feedback on solutions",
];

export default function CoursesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="py-16 md:py-24">
        <Container className="max-w-[1180px]">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Chip className="mb-4">Courses</Chip>
            <h1 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-5xl">
              Two courses. A clear plan.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-textSecondary sm:text-lg">
              Structured courses for competitive programming and math olympiad
              preparation — with practical lessons, guided problem solving, and
              mentor feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {courses.map((course) => (
              <article
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-borderDefault bg-surface p-7 shadow-sm transition-colors hover:border-borderStrong sm:p-8"
              >
                <div>
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-borderStrong bg-surfaceElevated px-3 py-1 text-xs font-medium text-textSecondary">
                      {course.badge}
                    </span>
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-500 dark:text-amber-300">
                      {course.discount}
                    </span>
                  </div>

                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
                    {course.level}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-textPrimary sm:text-3xl">
                    {course.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-textSecondary sm:text-base">
                    {course.description}
                  </p>

                  <div className="mt-6 rounded-xl border border-borderDefault bg-surfaceElevated/60 p-5">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-textMuted">
                      What you&apos;ll learn
                    </p>
                    <ul className="space-y-3.5">
                      {course.modules.map((mod) => (
                        <li
                          key={mod.name}
                          className="flex flex-col gap-1 sm:flex-row sm:gap-4"
                        >
                          <span className="shrink-0 font-mono text-xs font-semibold text-accent sm:w-20 sm:pt-0.5">
                            {mod.name}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-textPrimary">
                              {mod.title}
                            </p>
                            <p className="text-xs text-textMuted">
                              {mod.topics}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 border-t border-borderDefault pt-3.5 text-xs font-medium text-textMuted">
                      {course.meta}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-borderDefault pt-5">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-amber-500 dark:text-amber-300">
                      {course.discount}
                    </span>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-2xl font-bold text-textPrimary">
                        {course.priceNow}
                      </span>
                      <span className="text-sm text-textMuted line-through">
                        {course.priceWas}
                      </span>
                    </div>
                  </div>
                  <Link
                    href={`/join?track=${encodeURIComponent(course.title)}`}
                    className="btn-gradient inline-flex items-center justify-center rounded-[10px] px-5 py-2.5 text-sm font-semibold text-white transition-all"
                  >
                    Enroll now
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-borderDefault bg-surface/60 p-6 sm:grid-cols-2 lg:grid-cols-4">
            {includes.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-sm font-medium text-textSecondary"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent">
                  ✓
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
