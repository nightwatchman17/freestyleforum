import React from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CheckCircleIcon, TerminalIcon } from "@/components/common/Icons";

type HeroSectionProps = {
  className?: string;
};

export function HeroSection({ className }: HeroSectionProps) {
  const baseClasses = "pt-20 pb-16 md:pt-28 md:pb-24 relative overflow-hidden";

  return (
    <section className={className ? `${baseClasses} ${className}` : baseClasses}>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primaryBlue/10 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading level={1}>
              Think. Code. Compete. Grow.
            </SectionHeading>
            <p className="mb-4 max-w-xl text-lg text-secondaryText dark:text-gray-300 md:text-xl">
              Your Journey to Becoming a Better Programmer Starts Here.
            </p>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-mutedText dark:text-gray-400 md:text-lg">
              Master problem solving, strengthen your algorithmic thinking,
              prepare for ICPC, and build your programming future with
              freestyleforum.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/#courses"
                className="rounded-md bg-primaryBlue px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-deepBlue md:text-base"
              >
                Explore Courses
              </Link>
              <Link
                href="/#problem-solving"
                className="rounded-md border border-primaryBlue bg-white px-6 py-3 text-sm font-medium text-primaryBlue transition-colors hover:bg-lightBlue dark:border-blue-500 dark:bg-darkSurface dark:text-blue-400 dark:hover:bg-gray-800 md:text-base"
              >
                Start Problem Solving
              </Link>
            </div>
          </div>

          <div className="lg:order-2">
            <div
              className="overflow-hidden rounded-xl border border-gray-800 bg-darkSurface shadow-2xl"
              aria-label="Interactive code editor preview"
            >
              <div className="flex items-center justify-between border-b border-gray-800 bg-darkBackground px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-gray-400">
                    <TerminalIcon className="h-3.5 w-3.5 text-primaryBlue" />
                    binary_search.ts
                  </span>
                </div>
                <span className="rounded bg-primaryBlue/20 px-2 py-0.5 font-mono text-xs text-blue-300">
                  O(log n)
                </span>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-gray-200 sm:text-sm">
                <code>
                  <span className="text-blue-400">function</span>{" "}
                  <span className="text-amber-300">binarySearch</span>
                  (nums: <span className="text-emerald-300">number[]</span>,
                  target: <span className="text-emerald-300">number</span>):{" "}
                  <span className="text-emerald-300">number</span> {"{\n"}
                  {"  "}
                  <span className="text-blue-400">let</span> left = 0, right =
                  nums.length - 1;{"\n"}
                  {"  "}
                  <span className="text-blue-400">while</span> (left &lt;=
                  right) {"{\n"}
                  {"    "}
                  <span className="text-blue-400">const</span> mid = left +
                  ((right - left) &gt;&gt; 1);{"\n"}
                  {"    "}
                  <span className="text-blue-400">if</span> (nums[mid] ===
                  target) <span className="text-blue-400">return</span> mid;
                  {"\n"}
                  {"    "}
                  <span className="text-blue-400">if</span> (nums[mid] &lt;
                  target) left = mid + 1;{"\n"}
                  {"    "}
                  <span className="text-blue-400">else</span> right = mid - 1;
                  {"\n"}
                  {"  }\n"}
                  {"  "}
                  <span className="text-blue-400">return</span> -1;{"\n"}
                  {"}"}
                </code>
              </pre>

              <div className="flex items-center justify-between border-t border-gray-800 bg-darkBackground/80 px-4 py-2.5 text-xs">
                <span className="flex items-center gap-1.5 font-medium text-emerald-400">
                  <CheckCircleIcon className="h-4 w-4" />
                  All 42 test cases passed
                </span>
                <span className="font-mono text-gray-400">Runtime: 12ms</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
export type { HeroSectionProps };
