import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import { Chip } from "@/components/common/Chip";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Freestyle Forum courses, pricing, training format, and enrollment.",
};

const faqs = [
  {
    q: "Do I need contest experience to join?",
    a: "No. The foundations track starts from basic programming and school-level mathematics. If you are curious and willing to solve a few problems each week, you belong here.",
  },
  {
    q: "How much do the courses cost?",
    a: "Code Camp 1.0 costs ৳1,499 (regular price ৳3,000). Math Olympiad BaseCamp costs ৳999 (regular price ৳2,500). Both are currently available at a discounted price.",
  },
  {
    q: "Can I prepare for a different olympiad?",
    a: "Yes. The problem-solving habits transfer across math, informatics and other olympiads. Tell us what you are preparing for and we will point you to the most useful problems and sessions.",
  },
  {
    q: "How does the training work?",
    a: "Each week you receive a curated problem set and a live session. You submit written solutions or code, mentors review your reasoning within a few days, and the group upsolves the hardest problems together.",
  },
  {
    q: "What happens after I join?",
    a: "We reply with the session calendar, the course schedule, enrollment details, and a starter plan for your level.",
  },
];

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="py-16 md:py-24">
        <Container className="max-w-[1180px]">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Chip className="mb-4">FAQ</Chip>
              <h1 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-5xl">
                Questions, answered plainly.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-textSecondary">
                Still unsure? Write to{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-accent underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>{" "}
                and a human will reply.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {faqs.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-borderDefault bg-surface p-5 open:border-borderStrong"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-textPrimary">
                    <span>{item.q}</span>
                    <span className="text-accent transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-textSecondary">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
