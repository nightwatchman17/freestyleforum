import React from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import Logo from "@/components/layout/Logo";
import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer
      className="mt-auto border-t border-borderDefault bg-bgSoft/70 py-14"
      aria-label="Footer"
    >
      <Container className="max-w-[1180px]">
        <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" aria-label="Freestyle Forum home">
              <Logo />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-textMuted">
              A learning platform for competitive programming, math olympiads,
              and the habit of solving hard problems.
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-display text-sm font-semibold text-textPrimary">
              Courses
            </h3>
            <ul className="space-y-2.5 text-sm text-textMuted">
              <li>
                <Link
                  href="/courses"
                  className="transition-colors hover:text-textPrimary"
                >
                  Code Camp 1.0
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="transition-colors hover:text-textPrimary"
                >
                  Math Olympiad BaseCamp
                </Link>
              </li>
              <li>
                <Link
                  href="/join"
                  className="transition-colors hover:text-textPrimary"
                >
                  Enroll now
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-display text-sm font-semibold text-textPrimary">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-textMuted">
              <li>
                <Link
                  href="/mentors"
                  className="transition-colors hover:text-textPrimary"
                >
                  Mentors
                </Link>
              </li>
              <li>
                <Link
                  href="/math-notes"
                  className="transition-colors hover:text-textPrimary"
                >
                  Math notes
                </Link>
              </li>
              <li>
                <Link
                  href="/why-us"
                  className="transition-colors hover:text-textPrimary"
                >
                  Why us
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="transition-colors hover:text-textPrimary"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-display text-sm font-semibold text-textPrimary">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-textMuted">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-textPrimary"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <Link
                  href="/join"
                  className="transition-colors hover:text-textPrimary"
                >
                  Enroll now
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-borderDefault pt-6 text-sm text-textMuted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Freestyle Forum. All rights reserved.</p>
          <p>
            Built for people who like to know <em>why</em>.
          </p>
        </div>
      </Container>
    </footer>
  );
}
