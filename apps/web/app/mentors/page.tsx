import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import { Chip } from "@/components/common/Chip";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Mentors",
  description:
    "Meet Mahmud Hasan — Competitive Programming Mentor, ICT Lecturer, Asia West finalist, and 3× ICPC Dhaka Regional finalist.",
};

const tags = [
  "ICT Lecturer",
  "Asia West finalist",
  "3× ICPC Dhaka Regional finalist",
  "Codeforces Specialist",
];

export default function MentorsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="py-16 md:py-24">
        <Container className="max-w-[1180px]">
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Chip className="mb-4">Mentors</Chip>
              <h1 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-5xl">
                Learn from someone who competes.
              </h1>
            </div>
            <p className="text-base leading-relaxed text-textSecondary lg:col-span-6">
              A competitive programmer and coach who still solves problems for
              fun — and knows how to explain the idea you are missing.
            </p>
          </div>

          <article className="mx-auto max-w-2xl rounded-2xl border border-borderDefault bg-surface p-7 shadow-sm sm:p-8">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Image
                src="/assets/mentor-mahmud.jpg"
                alt="Portrait of Mahmud Hasan"
                width={92}
                height={92}
                className="h-24 w-24 rounded-2xl border border-borderStrong object-cover"
              />
              <div>
                <h2 className="font-display text-2xl font-bold text-textPrimary">
                  Mahmud Hasan
                </h2>
                <p className="mt-1 text-sm font-medium text-accent">
                  Competitive Programming Mentor
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-textSecondary sm:text-base">
              Mahmud teaches with a clear, practical approach that helps
              students understand concepts quickly and apply them in real
              problems. In his classes, he focuses on building strong
              fundamentals in C++, problem solving, and data structures.
            </p>

            <ul
              className="mt-6 flex flex-wrap gap-2"
              aria-label="Mahmud's achievements and specialties"
            >
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-borderDefault bg-surfaceElevated px-3 py-1 text-xs font-medium text-textSecondary"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-center justify-between border-t border-borderDefault pt-5 text-sm">
              <span className="text-textMuted">Contest coaching</span>
              <a
                href={`mailto:${siteConfig.email}?subject=Intro%20call%20with%20Mahmud`}
                className="font-semibold text-accent transition-colors hover:underline"
              >
                Intro call →
              </a>
            </div>
          </article>

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-textMuted">
            We are always looking for mentors and problem setters. If that
            sounds like you, write to{" "}
            <a
              href={`mailto:${siteConfig.email}?subject=Becoming%20a%20mentor`}
              className="font-medium text-accent underline underline-offset-4"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
