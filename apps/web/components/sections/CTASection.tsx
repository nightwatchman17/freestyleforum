import React from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";

type CTASectionProps = {
  className?: string;
};

export function CTASection({ className }: CTASectionProps) {
  const baseClasses =
    "py-16 md:py-24 bg-gradient-to-br from-secondaryBg to-border dark:from-darkSurface dark:to-darkBackground";

  return (
    <section
      id="cta"
      className={className ? `${baseClasses} ${className}` : baseClasses}
    >
      <Container className="max-w-3xl text-center">
        <div className="mx-auto max-w-xl rounded-2xl border border-border/70 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-darkSurface md:p-12">
          <SectionHeading
            level={2}
            className="mb-4 text-3xl font-bold tracking-tight text-primaryText dark:text-white md:text-4xl"
          >
            &ldquo;Your Next Breakthrough Starts Here.&rdquo;
          </SectionHeading>
          <p className="mx-auto mb-8 max-w-md text-base text-secondaryText dark:text-gray-300 md:text-lg">
            Build stronger problem-solving skills, prepare for competitive
            programming, and take your coding journey to the next level.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/#problem-solving"
              className="rounded-md bg-primaryBlue px-8 py-3 font-medium text-white transition-colors hover:bg-deepBlue"
            >
              Get Started
            </Link>
            <Link
              href="/#courses"
              className="rounded-md border border-primaryBlue bg-white px-8 py-3 font-medium text-primaryBlue transition-colors hover:bg-lightBlue dark:border-blue-500 dark:bg-darkBackground dark:text-blue-400 dark:hover:bg-gray-800"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CTASection;
export type { CTASectionProps };
