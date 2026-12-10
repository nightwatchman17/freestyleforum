import React from "react";
import Container from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";

type TestimonialsSectionProps = {
  className?: string;
};

const testimonials = [
  {
    id: "1",
    name: "Alex Johnson",
    role: "Computer Science Student",
    company: "University of Example",
    text: "freestyleforum helped me go from beginner to solving medium-difficulty problems in just 3 months. The structured learning paths are incredible!",
  },
  {
    id: "2",
    name: "Maria Chen",
    role: "Software Developer",
    company: "Tech Startup",
    text: "The problem-solving environment is exactly what I needed to prepare for technical interviews. The difficulty progression is perfect.",
  },
  {
    id: "3",
    name: "David Wilson",
    role: "ICPC Participant",
    company: "State University",
    text: "The ICPC preparation materials and virtual contests have significantly improved my contest performance. Highly recommended!",
  },
];

export function TestimonialsSection({ className }: TestimonialsSectionProps) {
  const baseClasses = "py-16 md:py-24";

  return (
    <section
      className={className ? `${baseClasses} ${className}` : baseClasses}
      aria-label="Testimonials"
    >
      <Container>
        <SectionHeading level={2}>Testimonials</SectionHeading>
        <p className="mb-10 max-w-2xl text-lg text-secondaryText">
          See what our learners have to say about their journey with
          freestyleforum.
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="flex flex-col justify-between rounded-lg border border-border/70 bg-white p-6 transition-colors hover:border-primaryBlue/30"
            >
              <blockquote className="mb-6 text-sm leading-relaxed text-secondaryText">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>
              <div className="border-t border-border/60 pt-4">
                <div className="font-semibold text-primaryText">
                  {testimonial.name}
                </div>
                <div className="text-xs text-mutedText">
                  {testimonial.role} • {testimonial.company}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default TestimonialsSection;
export type { TestimonialsSectionProps };
