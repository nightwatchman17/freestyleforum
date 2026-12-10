import React from "react"
import Container from "../layout/Container"
import { SectionHeading } from "../common/SectionHeading"

type TestimonialsSectionProps = {
  className?: string
}

const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  className,
}) => {
  const testimonials = [
    {
      id: "1",
      name: "Alex Johnson",
      role: "Computer Science Student",
      company: "University of Example",
      text:
        "freestyleforum helped me go from beginner to solving medium-difficulty problems in just 3 months. The structured learning paths are incredible!",
    },
    {
      id: "2",
      name: "Maria Chen",
      role: "Software Developer",
      company: "Tech Startup",
      text:
        "The problem-solving environment is exactly what I needed to prepare for technical interviews. The difficulty progression is perfect.",
    },
    {
      id: "3",
      name: "David Wilson",
      role: "ICPC Participant",
      company: "State University",
      text:
        "The ICPC preparation materials and virtual contests have significantly improved my contest performance. Highly recommended!",
    },
  ]

  const baseClasses = "pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden"

  return (
    <section
      className={className ? `${baseClasses} ${className}` : baseClasses}
      aria-label="Testimonials"
    >
      <Container>
        <SectionHeading level={2}>Testimonials</SectionHeading>
        <p className="text-gray-600 text-lg mb-8 max-w-2xl">
          See what our learners have to say about their journey with freestyleforum.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="p-6 rounded-lg bg-white border border-border/50 hover:border-primaryBlue/20 transition-colors"
            >
              <p className="text-gray-700 text-sm line-clamp-3 mb-4">
                {testimonial.text}
              </p>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-primaryText">{testimonial.name}</span>
                  <span className="text-gray-500 text-xs">{testimonial.role}</span>
                </div>
                <span className="text-gray-400 text-xs">{testimonial.company}</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default TestimonialsSection
export { TestimonialsSection, type TestimonialsSectionProps }
