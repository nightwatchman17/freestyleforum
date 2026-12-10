import React from "react";
import Container from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";

type CTASectionProps = {
  className?: string;
};

export function CTASection({ className }: CTASectionProps) {
  const baseClasses =
    "py-16 md:py-24 bg-gradient-to-br from-surfaceElevated to-surfaceSubtle";

  return (
    <section
      id="cta"
      className={className ? `${baseClasses} ${className}` : baseClasses}
    >
      <Container className="max-w-3xl text-center">
        <div className="mx-auto max-w-xl rounded-2xl border border-borderDefault bg-surface p-8 shadow-md md:p-12">
          <SectionHeading
            level={2}
            className="mb-4 text-3xl font-bold tracking-tight text-textPrimary md:text-4xl"
          >
            &ldquo;Your Next Breakthrough Starts Here.&rdquo;
          </SectionHeading>
          <p className="mx-auto mb-8 max-w-md text-base text-textSecondary md:text-lg">
            Build stronger problem-solving skills, prepare for competitive
            programming, and take your coding journey to the next level.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button href="/#problem-solving" variant="primary" size="lg">
              Get Started
            </Button>
            <Button href="/#courses" variant="outline" size="lg">
              Browse Courses
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CTASection;
export type { CTASectionProps };
