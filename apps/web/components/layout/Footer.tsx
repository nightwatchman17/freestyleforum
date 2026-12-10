import React from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { navigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";

type FooterProps = {
  className?: string;
};

export default function Footer({ className }: FooterProps) {
  const baseClasses =
    "bg-darkBackground text-gray-300 py-14 border-t border-gray-800/80";

  return (
    <footer
      id="contact"
      className={className ? `${baseClasses} ${className}` : baseClasses}
      aria-label="Footer"
    >
      <Container>
        <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="block text-xl font-bold text-white">
              {siteConfig.name}
            </span>
            <p className="mt-2 text-sm font-medium text-blue-400">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-400">
              {siteConfig.description}
            </p>
          </div>

          <div className="text-sm">
            <h3 className="mb-3 text-base font-semibold text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-gray-400">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-sm">
            <h3 className="mb-3 text-base font-semibold text-white">
              Learning Resources
            </h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link
                  href="/#categories"
                  className="transition-colors hover:text-white"
                >
                  Learning Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/#contests"
                  className="transition-colors hover:text-white"
                >
                  ICPC Preparation
                </Link>
              </li>
              <li>
                <Link
                  href="/#courses"
                  className="transition-colors hover:text-white"
                >
                  Featured Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/#cta"
                  className="transition-colors hover:text-white"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-gray-800 pt-6 md:flex-row md:items-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a
              href="https://github.com/nightwatchman17/freestyleforum"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
              aria-label="GitHub repository"
            >
              GitHub
            </a>
            <Link
              href="/#cta"
              className="transition-colors hover:text-white"
              aria-label="Join community"
            >
              Community
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
